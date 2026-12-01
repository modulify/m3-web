import type { ComponentSetupContext } from '@/utils/component'
import type { CSSProperties } from 'react'
import type { ElementReference } from '@modulify/m3-foundation/types/dom'
import type {
  HTMLAttributes,
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  ReactNode,
  Ref,
} from 'react'

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { compose } from '@/utils/events'
import defineComponent from '@/utils/component'
import { toClassName } from '@/utils/styling'
import { useAnimationFrame, useElementReference, useResizeObserver } from '@/hooks'

type AriaOptions = {
  label?: string;
  labelledBy?: string;
}

type DraggingHandle = 'max' | 'min'

export type M3SliderType = 'single' | 'centered' | 'range'
export type M3SliderSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type M3SliderOrientation = 'horizontal' | 'vertical'
export type M3SliderStopIndicators = 'all' | 'ends' | 'none'
export type M3SliderValue = number | [number, number] | null

export interface M3SliderProps extends HTMLAttributes<HTMLElement> {
  ref?: Ref<M3SliderExposed>;
  type?: M3SliderType;
  value?: M3SliderValue;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  orientation?: M3SliderOrientation;
  size?: M3SliderSize;
  ariaHandle?: AriaOptions;
  ariaHandleMin?: AriaOptions;
  ariaHandleMax?: AriaOptions;
  insetIcon?: ReactNode;
  valueIndicator?: boolean;
  stopIndicators?: M3SliderStopIndicators;
  onUpdate?: (value: number | [number, number]) => void;
}

export interface M3SliderExposed extends ElementReference<HTMLDivElement> {}

const ariaOptionsToAttrs = (options: AriaOptions): {
  'aria-label'?: string;
  'aria-labelledby'?: string;
} => {
  return {
    ...(options.label ? { 'aria-label': options.label } : {}),
    ...(options.labelledBy ? { 'aria-labelledby': options.labelledBy } : {}),
  }
}

const restrict = (value: number, [min, max]: [number, number]): number => {
  return Math.max(Math.min(max, value), min)
}

const distance = (a: number, b: number): number => Math.abs(a - b)
const closerToMin = (value: number, [min, max]: [number, number]): boolean => {
  return distance(value, min) < distance(value, max) || min === max && value < min
}
const inRange = (value: number, [min, max]: [number, number]): boolean => min <= value && value <= max
const toGap = (rect: DOMRect, orientation: M3SliderOrientation): [number, number] => {
  return orientation === 'vertical' ? [rect.top, rect.bottom] : [rect.left, rect.right]
}

const withPercentage = (value: number): CSSProperties => {
  return { '--percentage': `${value}%` } as CSSProperties
}

const withSegment = (start: number, length: number): CSSProperties => {
  return {
    '--start': `${start}%`,
    '--percentage': `${length}%`,
  } as CSSProperties
}

const getEventPosition = (
  event: globalThis.MouseEvent | globalThis.TouchEvent,
  orientation: M3SliderOrientation
): number | null => {
  const touch = 'touches' in event ? event.touches[0] : null

  return orientation === 'vertical'
    ? 'clientY' in event ? event.clientY : touch?.clientY ?? null
    : 'clientX' in event ? event.clientX : touch?.clientX ?? null
}

const arrowDirection = (
  code: string,
  orientation: M3SliderOrientation,
  rtl: boolean
): -1 | 0 | 1 => {
  if (orientation === 'vertical') {
    if (code === 'ArrowDown') {
      return -1
    }

    if (code === 'ArrowUp') {
      return 1
    }

    return 0
  }

  if (code === 'ArrowLeft') {
    return rtl ? 1 : -1
  }

  if (code === 'ArrowRight') {
    return rtl ? -1 : 1
  }

  return 0
}

export default defineComponent(function M3Slider({
  ref: _ref,
  type = 'single',
  value = null,
  min = 0,
  max = 100,
  step = 0,
  disabled = false,
  orientation = 'horizontal',
  size = 'xs',
  ariaHandle = {},
  ariaHandleMin = {},
  ariaHandleMax = {},
  insetIcon,
  valueIndicator = false,
  stopIndicators = 'ends',
  className = '',
  onKeyDown = () => {},
  onKeyUp = () => {},
  onUpdate = (_value) => {},
  ...attrs
}: M3SliderProps, { expose }: ComponentSetupContext<M3SliderExposed>) {
  const root = useRef<HTMLDivElement | null>(null)
  expose(useElementReference(root))
  const [dragging, setDragging] = useState<{
    min: number | null;
    max: number | null;
  }>({
    min: null,
    max: null,
  })
  const [draggingHandle, setDraggingHandle] = useState<DraggingHandle | null>(null)
  const [trackLength, setTrackLength] = useState(0)

  const keys = useRef({
    space: false,
  })

  const track = useRef<HTMLDivElement | null>(null)
  const fillerActive = useRef<HTMLDivElement | null>(null)
  const handleMax = useRef<HTMLDivElement | null>(null)
  const handleMin = useRef<HTMLDivElement | null>(null)
  const notches = useRef<Array<HTMLDivElement | null>>([])
  const draggingResetFrame = useAnimationFrame()
  const resizeUpdateFrame = useAnimationFrame()
  const notchesUpdateFrame = useAnimationFrame()

  const safeStep = Math.max(step, 0)

  const current = useMemo<[number, number]>(() => {
    if (Array.isArray(value)) {
      return value
    }

    const initial = type === 'centered' ? restrict(0, [min, max]) : max

    return value === null ? [min, initial] : [value, value]
  }, [
    max,
    min,
    value,
    type,
  ])

  const percentageOf = useCallback((value: number): number => {
    const denominator = max - min

    if (denominator === 0) {
      return 0
    }

    return 100 * (restrict(value, [min, max]) - min) / denominator
  }, [
    max,
    min,
  ])

  const percentage = useMemo(() => {
    const [valueMin, valueMax] = current

    return {
      min: dragging.min ?? percentageOf(valueMin),
      max: dragging.max ?? percentageOf(valueMax),
    }
  }, [
    current,
    dragging.max,
    dragging.min,
    percentageOf,
  ])

  const center = percentageOf(0)
  const activeStart = type === 'range'
    ? percentage.min
    : type === 'centered' ? Math.min(center, percentage.max) : 0
  const activeEnd = type === 'centered' ? Math.max(center, percentage.max) : percentage.max
  const iconPlacement = useMemo(() => {
    const length = trackLength || 320
    const iconSize = size === 'xl' ? 32 : 24
    const minimum = iconSize + 20
    const endAllowance = 8 - 6

    if ((activeEnd - activeStart) * length / 100 + endAllowance >= minimum) {
      return 'active'
    }

    if ((100 - activeEnd) * length / 100 + endAllowance >= minimum) {
      return 'inactive'
    }

    return null
  }, [activeEnd, activeStart, size, trackLength])

  const steps = useMemo(() => {
    const steps: number[] = []

    if (safeStep > 0) {
      let next = min + safeStep

      while (next < max) {
        steps.push(next)
        next += safeStep
      }
    }

    return steps
  }, [
    max,
    min,
    safeStep,
  ])

  const nearest = useCallback((value: number) => {
    if (safeStep > 0) {
      let prev = min

      while (prev + safeStep < value) {
        prev += safeStep
      }

      const next = prev + safeStep

      return distance(value, prev) < distance(value, next) ? prev : next
    }

    return value
  }, [
    min,
    safeStep,
  ])

  const getEventShare = useCallback((event: globalThis.MouseEvent | globalThis.TouchEvent): number | null => {
    const _track = track.current

    if (!_track) {
      return null
    }

    const rect = _track.getBoundingClientRect()
    const vertical = orientation === 'vertical'
    const length = vertical ? _track.offsetHeight : _track.offsetWidth
    const position = getEventPosition(event, orientation)

    if (length <= 0 || position === null) {
      return null
    }

    const reverse = vertical || getComputedStyle(_track).direction === 'rtl'
    const share = reverse
      ? ((vertical ? rect.bottom : rect.right) - position) / length
      : (position - rect.left) / length

    return restrict(share, [0, 1])
  }, [orientation])

  const getEventValue = useCallback((event: globalThis.MouseEvent | globalThis.TouchEvent): number | null => {
    const share = getEventShare(event)

    if (share === null) {
      return null
    }

    return nearest(min + (max - min) * share)
  }, [
    getEventShare,
    max,
    min,
    nearest,
  ])

  const stepFor = useCallback((leap: boolean): number => {
    const step = distance(min, max) / 100

    return safeStep > 0 ? safeStep : leap ? 10 * step : step
  }, [
    max,
    min,
    safeStep,
  ])

  const nextFor = useCallback((value: number, stepOrLeap: number | boolean): number => {
    const step = typeof stepOrLeap === 'boolean' ? stepFor(stepOrLeap) : stepOrLeap
    const next = value + step

    return distance(next, max) < step ? max : next
  }, [
    max,
    stepFor,
  ])

  const rangeBy = useCallback((value: number, step: number): [number, number] => {
    const restricted = restrict(value, [min, max])

    if (step > 0) {
      let prev = min

      while (prev + step < restricted) {
        prev += step
      }

      return [prev, nextFor(prev, step)]
    }

    return [restricted, restricted]
  }, [
    max,
    min,
    nextFor,
  ])

  const resetDragging = useCallback((handle: DraggingHandle) => {
    draggingResetFrame.request(() => {
      setDragging(current => ({
        ...current,
        [handle]: null,
      }))
    })
  }, [draggingResetFrame])

  const setValueMax = useCallback((value: number) => {
    if (type === 'range') {
      const [valueMin] = current

      onUpdate([valueMin, Math.max(valueMin, value)])

      return
    }

    onUpdate(value)
  }, [
    current,
    onUpdate,
    type,
  ])

  const setValueMin = useCallback((value: number) => {
    const [, valueMax] = current

    onUpdate([Math.min(value, valueMax), valueMax])
  }, [
    current,
    onUpdate,
  ])

  const onNotchMaxClick = useCallback(() => {
    if (disabled) {
      return
    }

    if (type !== 'range') {
      onUpdate(max)
      return
    }

    onUpdate([current[0], max])
  }, [
    current,
    type,
    max,
    disabled,
    onUpdate,
  ])

  const onNotchMinClick = useCallback(() => {
    if (disabled) {
      return
    }

    if (type !== 'range') {
      onUpdate(min)
      return
    }

    onUpdate([min, current[1]])
  }, [
    current,
    type,
    min,
    disabled,
    onUpdate,
  ])

  const onNotchClick = useCallback((value: number, index: number) => {
    if (disabled || notches.current[index]?.classList.contains('m3-slider__notch_hidden')) {
      return
    }

    if (type !== 'range') {
      onUpdate(value)
      return
    }

    const [valueMin, valueMax] = current

    onUpdate(closerToMin(value, [valueMin, valueMax])
      ? [value, valueMax]
      : [valueMin, value])
  }, [
    current,
    disabled,
    onUpdate,
    type,
  ])

  const onTrackClick = useCallback((event: ReactMouseEvent<HTMLDivElement>) => {
    if (disabled || (event.target as HTMLElement).closest('.m3-slider__handle, .m3-slider__notch')) {
      return
    }

    const next = getEventValue(event.nativeEvent)

    if (next === null) {
      return
    }

    if (type !== 'range') {
      onUpdate(next)
      return
    }

    const [valueMin, valueMax] = current

    onUpdate(closerToMin(next, [valueMin, valueMax])
      ? [next, valueMax]
      : [valueMin, next])
  }, [current, disabled, getEventValue, onUpdate, type])

  const onKeyDownForMax = useCallback((event: ReactKeyboardEvent<HTMLElement>) => {
    if (disabled) {
      return
    }

    const [, valueMax] = current
    const [rangeMin, rangeMax] = rangeBy(valueMax, stepFor(keys.current.space))

    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
    const direction = arrowDirection(event.code, orientation, rtl)

    if (direction < 0) {
      setValueMax(rangeMin)
    } else if (direction > 0) {
      setValueMax(rangeMax === valueMax ? nextFor(rangeMax, keys.current.space) : rangeMax)
    } else if (event.code === 'End') {
      setValueMax(max)
    } else if (event.code === 'Home') {
      setValueMax(min)
    }

    if (direction !== 0 || event.code === 'Home' || event.code === 'End') {
      event.preventDefault()
    }
  }, [
    current,
    disabled,
    max,
    min,
    orientation,
    nextFor,
    rangeBy,
    setValueMax,
    stepFor,
  ])

  const onKeyDownForMin = useCallback((event: ReactKeyboardEvent<HTMLElement>) => {
    if (disabled) {
      return
    }

    const [valueMin] = current
    const [rangeMin, rangeMax] = rangeBy(valueMin, stepFor(keys.current.space))

    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
    const direction = arrowDirection(event.code, orientation, rtl)

    if (direction < 0) {
      setValueMin(rangeMin)
    } else if (direction > 0) {
      setValueMin(rangeMax === valueMin ? nextFor(rangeMax, keys.current.space) : rangeMax)
    } else if (event.code === 'End') {
      setValueMin(max)
    } else if (event.code === 'Home') {
      setValueMin(min)
    }

    if (direction !== 0 || event.code === 'Home' || event.code === 'End') {
      event.preventDefault()
    }
  }, [
    current,
    disabled,
    max,
    min,
    orientation,
    nextFor,
    rangeBy,
    setValueMin,
    stepFor,
  ])

  const onMoveMax = useCallback((event: globalThis.MouseEvent | globalThis.TouchEvent) => {
    const value = getEventValue(event)
    const [valueMin] = current

    if (value === null) {
      return
    }

    if (type === 'range' && value < valueMin) {
      setDraggingHandle('min')
      setDragging({ min: percentageOf(value), max: null })
      onUpdate([value, valueMin])
      resetDragging('min')

      return
    }

    setDragging(current => ({
      ...current,
      max: percentageOf(value),
    }))
    setValueMax(value)

    resetDragging('max')
  }, [
    current,
    type,
    getEventValue,
    percentageOf,
    resetDragging,
    setValueMax,
    onUpdate,
  ])

  const onMoveMin = useCallback((event: globalThis.MouseEvent | globalThis.TouchEvent) => {
    if (type !== 'range') {
      return
    }

    const value = getEventValue(event)
    const [, valueMax] = current

    if (value === null) {
      return
    }

    if (value > valueMax) {
      setDraggingHandle('max')
      setDragging({ min: null, max: percentageOf(value) })
      onUpdate([valueMax, value])
      resetDragging('max')

      return
    }

    setDragging(current => ({
      ...current,
      min: percentageOf(value),
    }))
    setValueMin(value)
    resetDragging('min')
  }, [
    current,
    type,
    getEventValue,
    percentageOf,
    resetDragging,
    setValueMin,
    onUpdate,
  ])

  const updateNotches = useCallback(() => {
    const _active = fillerActive.current?.getBoundingClientRect()
    const _max = handleMax.current?.getBoundingClientRect()
    const _min = handleMin.current?.getBoundingClientRect()
    const centerOf = (rect: DOMRect): number | null => {
      const [start, end] = toGap(rect, orientation)

      return end > start ? (start + end) / 2 : null
    }

    notches.current.forEach((notch) => {
      if (!notch) {
        return
      }

      const marker = notch.firstElementChild?.getBoundingClientRect()

      if (!marker) {
        return
      }

      const position = orientation === 'vertical'
        ? (marker.top + marker.bottom) / 2
        : (marker.left + marker.right) / 2
      const maxCenter = _max && centerOf(_max)
      const minCenter = _min && centerOf(_min)
      const hidden = maxCenter != null && distance(position, maxCenter) < 10 ||
        minCenter != null && distance(position, minCenter) < 10

      notch.classList.toggle('m3-slider__notch_active', !!_active && inRange(position, toGap(_active, orientation)))
      notch.classList.toggle('m3-slider__notch_hidden', !!hidden)

      notch.setAttribute('aria-hidden', hidden ? 'true' : 'false')
    })
  }, [orientation])

  const requestNotchesUpdate = useCallback(() => {
    resizeUpdateFrame.request(() => {
      const element = track.current

      if (element) {
        setTrackLength(orientation === 'vertical' ? element.offsetHeight : element.offsetWidth)
      }

      updateNotches()
    })
  }, [orientation, resizeUpdateFrame, updateNotches])

  useResizeObserver(
    [track, fillerActive, handleMax, handleMin],
    requestNotchesUpdate
  )

  const setNotchAt = useCallback((index: number, notch: HTMLDivElement | null) => {
    notches.current[index] = notch
  }, [])

  useEffect(() => {
    if (!draggingHandle || disabled) {
      return
    }

    const onMove = (event: globalThis.MouseEvent | globalThis.TouchEvent) => {
      draggingHandle === 'max' ? onMoveMax(event) : onMoveMin(event)
    }

    const stop = () => setDraggingHandle(null)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', stop)
    window.addEventListener('touchmove', onMove)
    window.addEventListener('touchcancel', stop)
    window.addEventListener('touchend', stop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', stop)
      window.removeEventListener('touchmove', onMove)
      window.removeEventListener('touchcancel', stop)
      window.removeEventListener('touchend', stop)
    }
  }, [
    disabled,
    draggingHandle,
    onMoveMax,
    onMoveMin,
  ])

  useEffect(() => {
    if (disabled) {
      setDraggingHandle(null)
    }
  }, [disabled])

  useEffect(() => {
    notchesUpdateFrame.request(updateNotches)

    return notchesUpdateFrame.cancel
  }, [
    current,
    dragging.max,
    dragging.min,
    notchesUpdateFrame,
    stopIndicators,
    steps,
    updateNotches,
  ])

  return (
    <div
      ref={root}
      className={toClassName([className, {
        'm3-slider': true,
        'm3-slider_range': type === 'range',
        'm3-slider_centered': type === 'centered',
        'm3-slider_negative': type === 'centered' && percentage.max < center,
        'm3-slider_vertical': orientation === 'vertical',
        'm3-slider_sm': size === 'sm',
        'm3-slider_md': size === 'md',
        'm3-slider_lg': size === 'lg',
        'm3-slider_xl': size === 'xl',
        'm3-slider_stepped': safeStep > 0,
        'm3-slider_disabled': disabled,
      }])}
      role="group"
      {...attrs}
      onKeyDown={compose((event) => {
        if (event.code === 'Space') {
          keys.current.space = true
        }
      }, onKeyDown)}
      onKeyUp={compose((event) => {
        if (event.code === 'Space') {
          keys.current.space = false
        }
      }, onKeyUp)}
    >
      <div ref={track} className="m3-slider__track" onClick={onTrackClick}>
        {stopIndicators !== 'none' && (
          <div className="m3-slider__scale">
            <div
              ref={(el) => setNotchAt(0, el)}
              aria-label={String(min)}
              style={withPercentage(0)}
              role="button"
              className="m3-slider__notch"
              onClick={onNotchMinClick}
            >
              <div className="m3-slider__notch-control" />
            </div>

            {stopIndicators === 'all' && steps.map((p, i) => (
              <div
                key={p}
                ref={(el) => setNotchAt(i + 1, el)}
                aria-label={String(p)}
                style={withPercentage(percentageOf(p))}
                role="button"
                className="m3-slider__notch"
                onClick={() => onNotchClick(p, i + 1)}
              >
                <div className="m3-slider__notch-control" />
              </div>
            ))}

            <div
              ref={(el) => setNotchAt(stopIndicators === 'all' ? steps.length + 1 : 1, el)}
              aria-label={String(max)}
              style={withPercentage(100)}
              role="button"
              className="m3-slider__notch"
              onClick={onNotchMaxClick}
            >
              <div className="m3-slider__notch-control" />
            </div>
          </div>
        )}

        {type === 'range' ? (
          <div
            style={withPercentage(percentage.min)}
            className={toClassName({
              'm3-slider__value': true,
              'm3-slider__value_min': true,
              'm3-slider__value_pressed': draggingHandle === 'min' && !disabled,
            })}
            onTransitionEnd={updateNotches}
          >
            <div
              ref={handleMin}
              aria-valuemin={min}
              aria-valuemax={current[1]}
              aria-valuenow={current[0]}
              aria-orientation={orientation}
              aria-disabled={disabled ? 'true' : 'false'}
              tabIndex={0}
              role="slider"
              className="m3-slider__handle"
              {...ariaOptionsToAttrs(ariaHandleMin)}
              onKeyDown={onKeyDownForMin}
              onMouseDown={(event) => {
                if (!disabled && event.button === 0) {
                  setDraggingHandle('min')
                }
              }}
              onTouchStart={() => {
                if (!disabled) {
                  setDraggingHandle('min')
                }
              }}
            />
            {valueIndicator && draggingHandle === 'min' && !disabled ? (
              <span className="m3-slider__indicator" aria-hidden="true">
                <span className="m3-slider__indicator-text" title={String(current[0])}>
                  {current[0]}
                </span>
              </span>
            ) : null}
          </div>
        ) : null}

        <div
          style={withPercentage(percentage.max)}
          className={toClassName({
            'm3-slider__value': true,
            'm3-slider__value_max': true,
            'm3-slider__value_pressed': draggingHandle === 'max' && !disabled,
          })}
          onTransitionEnd={updateNotches}
        >
          <div
            ref={handleMax}
            aria-valuemin={type === 'range' ? current[0] : min}
            aria-valuemax={max}
            aria-valuenow={current[1]}
            aria-orientation={orientation}
            aria-disabled={disabled ? 'true' : 'false'}
            tabIndex={0}
            role="slider"
            className="m3-slider__handle"
            {...ariaOptionsToAttrs({
              ...ariaHandle,
              ...ariaHandleMax,
            })}
            onKeyDown={onKeyDownForMax}
            onMouseDown={(event) => {
              if (!disabled && event.button === 0) {
                setDraggingHandle('max')
              }
            }}
            onTouchStart={() => {
              if (!disabled) {
                setDraggingHandle('max')
              }
            }}
          />
          {valueIndicator && draggingHandle === 'max' && !disabled ? (
            <span className="m3-slider__indicator" aria-hidden="true">
              <span className="m3-slider__indicator-text" title={String(current[1])}>
                {current[1]}
              </span>
            </span>
          ) : null}
        </div>

        {type !== 'single' ? (
          <div
            style={withSegment(0, activeStart)}
            className={toClassName({
              'm3-slider__filler': true,
              'm3-slider__filler_min': true,
              'm3-slider__filler_empty': activeStart === 0,
            })}
          />
        ) : null}

        <div
          ref={fillerActive}
          style={withSegment(activeStart, activeEnd - activeStart)}
          className={toClassName({
            'm3-slider__filler': true,
            'm3-slider__filler_active': true,
            'm3-slider__filler_empty': activeStart === activeEnd,
          })}
        >
          {insetIcon && type === 'single' && iconPlacement === 'active' && size !== 'xs' && size !== 'sm' ? (
            <span className="m3-slider__icon" aria-hidden="true">{insetIcon}</span>
          ) : null}
        </div>

        <div
          style={withSegment(activeEnd, 100 - activeEnd)}
          className={toClassName({
            'm3-slider__filler': true,
            'm3-slider__filler_max': true,
            'm3-slider__filler_empty': activeEnd === 100,
          })}
        >
          {insetIcon && type === 'single' && iconPlacement === 'inactive' && size !== 'xs' && size !== 'sm' ? (
            <span className="m3-slider__icon" aria-hidden="true">{insetIcon}</span>
          ) : null}
        </div>
      </div>
    </div>
  )
})

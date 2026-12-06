import type { CloserEvent } from '@modulify/m3-foundation/types/components/popper'
import type { ComponentSetupContext } from '@/utils/component'
import type { M3PopperExposed, M3PopperProps } from './types'

import {
  activatePopover,
  mountPopoverHost,
  raisePopover,
  resolvePopoverContainer,
} from '@modulify/m3-foundation/lib/layers'
import Scheduler from '@modulify/m3-foundation/lib/Scheduler'

import { computePosition } from '@modulify/m3-foundation/lib/popper/floating'
import { createPortal } from 'react-dom'
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react'

import * as globalEvents from '@modulify/m3-foundation/lib/popper/globalEvents'

import defineComponent from '@/utils/component'
import { toClassName } from '@/utils/styling'
import {
  useAnimationFrame,
  useRecord,
  useTimeout,
  useWatch,
} from '@/hooks'

import { useAutoAdjust, useDelay, useListening } from './hooks'

type HideReason = 'generic' | 'by-closer' | 'by-miss-click'

export default defineComponent(function M3Popper({
  ref: _ref,
  target,
  targetTriggers = ['click'],
  popperTriggers = [],
  shown = false,
  hideOnMissClick = false,
  placement = 'bottom',
  strategy = 'absolute',
  boundary = 'clippingAncestors',
  container,
  offsetMainAxis = 0,
  offsetCrossAxis = 0,
  shiftStep = 0,
  overflow = [],
  delay = 0,
  disabled = false,
  animated = false,
  detachTimeout = 5000,
  className = '',
  children = [],
  onShow = () => {},
  onHide = (_: HideReason) => {},
  onToggle = (_: boolean) => {},
  onDispose = () => {},
  ...attrs
}: M3PopperProps, { expose }: ComponentSetupContext<M3PopperExposed>) {
  const [
    showDelay,
    hideDelay,
  ] = useDelay(delay)

  const state = useRecord({
    attached: false,
    showDelay,
    showing: false,
    shown: false,
    hideDelay,
    hideOnMissClick,
    hiding: false,
    clicked: false,
    touched: false,
    disposed: false,
    detachTimeout,
  }, ['attached', 'shown'])

  useWatch(showDelay, showDelay => state.showDelay = showDelay)
  useWatch(hideDelay, hideDelay => state.hideDelay = hideDelay)
  useWatch(hideOnMissClick, hideOnMissClick => state.hideOnMissClick = hideOnMissClick)
  useWatch(detachTimeout, detachTimeout => state.detachTimeout = detachTimeout)

  const handlers = useRecord({
    onShow,
    onHide,
    onToggle,
    onDispose,
  })

  useWatch(onShow, onShow => handlers.onShow = onShow)
  useWatch(onHide, onHide => handlers.onHide = onHide)
  useWatch(onToggle, onToggle => handlers.onToggle = onToggle)
  useWatch(onDispose, onDispose => handlers.onDispose = onDispose)

  const targetRef = useRef(target)
  const containerRef = useRef(container)
  containerRef.current = container
  const positionerRef = useRef<HTMLDivElement | null>(null)
  const popperRef = useRef<HTMLDivElement | null>(null)
  const portalHost = useMemo(() => typeof document === 'undefined' ? null : document.createElement('div'), [])

  const applyAnimationSide = useCallback((side: 'top' | 'bottom' | 'left' | 'right') => {
    if (!popperRef.current) {
      return
    }

    const style = popperRef.current.style

    if (side === 'top') {
      style.setProperty('--m3-popper-origin-x', 'center')
      style.setProperty('--m3-popper-origin-y', 'bottom')
      style.setProperty('--m3-popper-enter-x', '0px')
      style.setProperty('--m3-popper-enter-y', '-2px')
      style.setProperty('--m3-popper-scale-x-hidden', '0.995')
      style.setProperty('--m3-popper-scale-y-hidden', '0.72')
      return
    }

    if (side === 'left') {
      style.setProperty('--m3-popper-origin-x', 'right')
      style.setProperty('--m3-popper-origin-y', 'center')
      style.setProperty('--m3-popper-enter-x', '-2px')
      style.setProperty('--m3-popper-enter-y', '0px')
      style.setProperty('--m3-popper-scale-x-hidden', '0.72')
      style.setProperty('--m3-popper-scale-y-hidden', '0.995')
      return
    }

    if (side === 'right') {
      style.setProperty('--m3-popper-origin-x', 'left')
      style.setProperty('--m3-popper-origin-y', 'center')
      style.setProperty('--m3-popper-enter-x', '2px')
      style.setProperty('--m3-popper-enter-y', '0px')
      style.setProperty('--m3-popper-scale-x-hidden', '0.72')
      style.setProperty('--m3-popper-scale-y-hidden', '0.995')
      return
    }

    style.setProperty('--m3-popper-origin-x', 'center')
    style.setProperty('--m3-popper-origin-y', 'top')
    style.setProperty('--m3-popper-enter-x', '0px')
    style.setProperty('--m3-popper-enter-y', '2px')
    style.setProperty('--m3-popper-scale-x-hidden', '0.995')
    style.setProperty('--m3-popper-scale-y-hidden', '0.72')
  }, [])

  const positioning = useMemo(() => ({
    placement,
    strategy,
    boundary,
    overflow,
    offsetMainAxis: Number(offsetMainAxis),
    offsetCrossAxis: Number(offsetCrossAxis),
    shiftStep,
  }), [
    placement,
    strategy,
    boundary,
    overflow,
    offsetMainAxis,
    offsetCrossAxis,
    shiftStep,
  ])

  const adjustDo = useCallback(async () => {
    if (targetRef.current && positionerRef.current && !state.disposed) {
      const result = await computePosition(positionerRef.current, targetRef.current, {
        ...positioning,
        onReferenceHidden: hide,
      })

      if (animated) {
        applyAnimationSide(result.side)
      }
    }
  }, [
    animated,
    applyAnimationSide,
    positioning,
  ])

  const [
    adjustOn,
    adjustOff,
  ] = useAutoAdjust(targetRef, positionerRef, adjustDo)

  const adjust = useRecord({
    do: adjustDo,
    on: adjustOn,
    off: adjustOff,
  })

  useWatch(adjustDo, adjustDo => adjust.do = adjustDo)
  useWatch(adjustOn, adjustOn => adjust.on = adjustOn)
  useWatch(adjustOff, adjustOff => adjust.off = adjustOff)

  const scheduler = useMemo(() => ({
    showing: new Scheduler(),
    detach: new Scheduler(),
  }), [])
  const showRequest = useRef(0)
  const pendingShow = useRef<number | null>(null)
  const showFrame = useAnimationFrame()
  const showingFrame = useAnimationFrame()
  const globalClickFrame = useAnimationFrame()
  const globalTouchFrame = useAnimationFrame()
  const showingTimeout = useTimeout(() => state.showing = false, 0)
  const touchedTimeout = useTimeout(() => state.touched = false, 300)
  const attachedTimeout = useTimeout(async () => {
    if (state.shown) {
      adjust.off()
      await adjust.do()
      adjust.on()
    }
  }, 0)

  const doShow = useCallback((request: number) => {
    scheduler.detach.abort()
    scheduler.showing.abort()

    if (!state.shown) {
      pendingShow.current = request
      showFrame.request(async () => {
        while (request === showRequest.current && !state.hiding && !state.disposed) {
          const reference = targetRef.current
          const positioner = positionerRef.current
          if (!reference?.isConnected || !positioner?.isConnected) return

          await adjust.do()
          if (request !== showRequest.current || state.hiding || state.disposed) return
          if (!reference.isConnected || !positioner.isConnected) return
          if (targetRef.current !== reference || positionerRef.current !== positioner) continue

          adjust.on()
          pendingShow.current = null
          state.shown = true
          handlers.onToggle(true)
          return
        }
      })
    }
  }, [])

  const setPositioner = useCallback((element: HTMLDivElement | null) => {
    positionerRef.current = element

    if (element && pendingShow.current !== null && !state.hiding) {
      doShow(pendingShow.current)
    }
  }, [doShow])

  const doHide = useCallback(async () => {
    scheduler.showing.abort()

    if (!state.shown) {
      return
    }

    adjust.off()

    state.shown = false
    handlers.onToggle(false)

    scheduler.detach.abort()
    if (state.detachTimeout !== null) {
      scheduler.detach.schedule(() => state.attached = false, Number(state.detachTimeout))
    }
  }, [])

  const contains = useCallback((el: Element | null): boolean => positionerRef.current?.contains(el) ?? false, [])

  const show = useCallback((immediately = false) => {
    if (state.disposed) {
      return
    }

    state.hiding = false
    // show only runs in a client instance, where the popover host exists.
    const host = portalHost!
    mountPopoverHost(host, targetRef.current, containerRef.current)
    raisePopover(host)
    state.showing = true
    state.attached = true

    pendingShow.current = null
    const request = ++showRequest.current
    scheduler.showing.schedule(() => doShow(request), immediately ? 0 : state.showDelay)

    handlers.onShow()
    showingFrame.request(showingTimeout.schedule)
  }, [])

  const hide = useCallback((immediately = false, reason: HideReason = 'generic'): void => {
    showRequest.current++
    pendingShow.current = null
    state.hiding = true

    scheduler.showing.schedule(doHide, immediately ? 0 : state.hideDelay)

    handlers.onHide(reason)
  }, [])

  const onGlobalTap = useCallback((event: CloserEvent, touch = false) => {
    const captures = state.clicked || contains(event.target as Element)
    const frame = touch ? globalTouchFrame : globalClickFrame

    frame.request(() => {
      if (state.shown && (
        event.m3PopperCloseAll ||
        event.m3PopperClose && (captures || state.hideOnMissClick) ||
        !state.showing && state.hideOnMissClick && !captures
      )) {
        hide()

        if (touch) {
          state.touched = true
          touchedTimeout.schedule()
        }
      }
    })
  }, [])

  expose({
    get el () { return positionerRef.current },
    show,
    hide,
    adjust: () => adjust.do(),
    contains,
  })

  const listening = useListening([
    event => {
      if (!state.shown || state.hiding) {
        event.processedByM3Popper = true
        !state.touched && show()
      }
    },
    event => !event.processedByM3Popper && hide(),
  ])

  const initialize = useCallback((disposed = false): void => {
    if (!disposed) {
      state.disposed = false

      if (targetRef.current) {
        listening.target.start(targetRef.current, targetTriggers)
      }
    } else {
      state.disposed = true
    }
  }, [])

  const dispose = useCallback(() => {
    if (state.disposed) {
      return
    }

    state.disposed = true

    listening.target.stop()
    listening.popper.stop()

    hide(true)

    state.attached = false
    portalHost?.remove()

    handlers.onDispose()
  }, [])

  useWatch(shown, shown => shown ? show() : hide())

  useWatch(target, async target => {
    if (targetRef.current) {
      targetRef.current = target
      listening.target.target = target

      if (state.shown) {
        adjust.on()
        await adjust.do()
      }
    } else {
      targetRef.current = target

      initialize(disabled)

      if (shown && !disabled) {
        show()
      }
    }
  })

  useWatch(targetTriggers, t => listening.target.triggers = t)
  useWatch(popperTriggers, t => listening.popper.triggers = t)

  useLayoutEffect(() => {
    const element = positionerRef.current
    if (!element || state.disposed) return

    listening.popper.stop()
    listening.popper.start(element, popperTriggers)

    return () => {
      listening.popper.stop()
      listening.popper.target = null
    }
  }, [state.attached])

  useWatch(positioning, () => adjust.do(), { deep: true })

  useWatch(state.attached, (isAttached, wasAttached) => {
    if (isAttached && !wasAttached) {
      attachedTimeout.schedule()
    }
  })

  useEffect(() => {
    if (!state.attached || !portalHost) {
      portalHost?.remove()
      return
    }

    const destination = resolvePopoverContainer(targetRef.current, container)
    if (portalHost.parentElement !== destination) destination.append(portalHost)
  }, [state.attached, target, container, portalHost])

  useLayoutEffect(() => {
    if (!state.shown || !portalHost) return
    return activatePopover(portalHost, () => hide(true))
  }, [state.shown, portalHost])

  useWatch(disabled, disabled => {
    if (disabled) {
      dispose()
    } else {
      initialize()

      if (shown) {
        show()
      }
    }
  })

  useWatch(animated, animated => {
    if (!animated && popperRef.current) {
      popperRef.current.style.removeProperty('--m3-popper-origin-x')
      popperRef.current.style.removeProperty('--m3-popper-origin-y')
      popperRef.current.style.removeProperty('--m3-popper-enter-x')
      popperRef.current.style.removeProperty('--m3-popper-enter-y')
      popperRef.current.style.removeProperty('--m3-popper-scale-x-hidden')
      popperRef.current.style.removeProperty('--m3-popper-scale-y-hidden')
    }
  })

  useEffect(() => {
    const onGlobalClick = (event: CloserEvent) => onGlobalTap(event)
    const onGlobalTouch = (event: CloserEvent) => onGlobalTap(event, true)
    const onGlobalMousedown = (event: Event) => {
      state.clicked = contains(event.target as Element)
    }

    globalEvents.on('click', onGlobalClick)
    globalEvents.on('mousedown', onGlobalMousedown)
    globalEvents.on('touchend', onGlobalTouch)

    initialize(disabled)

    if (shown && !disabled) {
      show()
    }

    return () => {
      adjust.off()

      globalEvents.off('click', onGlobalClick)
      globalEvents.off('mousedown', onGlobalMousedown)
      globalEvents.off('touchend', onGlobalTouch)

      dispose()
    }
  }, [])

  return state.attached && portalHost ? createPortal(
    <div
      ref={setPositioner}
      className="m3-popper-positioner"
    >
      <div
        ref={popperRef}
        className={toClassName([className, {
          'm3-popper': true,
          'm3-popper_animated': animated,
          'm3-popper_shown': state.shown,
        }])}
        {...attrs}
      >
        {children}
      </div>
    </div>,
    portalHost
  ) : null
})

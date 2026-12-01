<template>
    <div
        ref="root"
        :class="{
            'm3-slider': true,
            'm3-slider_range': type === 'range',
            'm3-slider_centered': type === 'centered',
            'm3-slider_negative': type === 'centered' && percentage.max < center,
            'm3-slider_vertical': orientation === 'vertical',
            'm3-slider_sm': size === 'sm',
            'm3-slider_md': size === 'md',
            'm3-slider_lg': size === 'lg',
            'm3-slider_xl': size === 'xl',
            'm3-slider_stepped': step > 0,
            'm3-slider_disabled': disabled,
        }"
        role="group"
        v-bind="$attrs"
        @keydown.space="keys.space = true"
        @keyup.space="keys.space = false"
    >
        <div ref="track" class="m3-slider__track" @click="onTrackClick">
            <div v-if="stopIndicators !== 'none'" class="m3-slider__scale">
                <div
                    :ref="el => setNotchAt(0, el)"
                    :aria-label="String(min)"
                    role="button"
                    style="--percentage: 0%"
                    class="m3-slider__notch"
                    @click="onNotchMinClick"
                >
                    <div class="m3-slider__notch-control" />
                </div>

                <div
                    v-for="(p, i) in stopIndicators === 'all' ? steps : []"
                    :key="p"
                    :ref="el => setNotchAt(i + 1, el)"
                    :aria-label="String(p)"
                    :style="`--percentage: ${percentageOf(p)}%;`"
                    role="button"
                    class="m3-slider__notch"
                    @click="onNotchClick(p, i + 1)"
                >
                    <div class="m3-slider__notch-control" />
                </div>

                <div
                    :ref="el => setNotchAt(stopIndicators === 'all' ? steps.length + 1 : 1, el)"
                    :aria-label="String(max)"
                    role="button"
                    style="--percentage: 100%"
                    class="m3-slider__notch"
                    @click="onNotchMaxClick"
                >
                    <div class="m3-slider__notch-control" />
                </div>
            </div>

            <div
                v-if="type === 'range'"
                :class="{
                    'm3-slider__value': true,
                    'm3-slider__value_min': true,
                    'm3-slider__value_pressed': draggingHandle === 'min' && !disabled,
                }"
                :style="{ '--percentage': `${percentage.min}%` }"
                @transitionend="updateNotches"
            >
                <div
                    ref="handleMin"
                    :aria-valuemin="min"
                    :aria-valuemax="current[1]"
                    :aria-valuenow="current[0]"
                    :aria-orientation="orientation"
                    :aria-disabled="disabled ? 'true' : 'false'"
                    role="slider"
                    tabindex="0"
                    class="m3-slider__handle"
                    v-bind="ariaOptionsToAttrs(ariaHandleMin)"
                    @keydown="onKeyDownForMin"
                    @mousedown.left="onStartDragging('min')"
                    @touchstart="onStartDragging('min')"
                />

                <span
                    v-if="valueIndicator && draggingHandle === 'min' && !disabled"
                    class="m3-slider__indicator"
                    aria-hidden="true"
                >
                    <span :title="String(current[0])" class="m3-slider__indicator-text">{{ current[0] }}</span>
                </span>
            </div>

            <div
                :style="{ '--percentage': `${percentage.max}%` }"
                :class="{
                    'm3-slider__value': true,
                    'm3-slider__value_max': true,
                    'm3-slider__value_pressed': draggingHandle === 'max' && !disabled,
                }"
                @transitionend="updateNotches"
            >
                <div
                    ref="handleMax"
                    :aria-valuemin="type === 'range' ? current[0] : min"
                    :aria-valuemax="max"
                    :aria-valuenow="current[1]"
                    :aria-orientation="orientation"
                    :aria-disabled="disabled ? 'true' : 'false'"
                    role="slider"
                    tabindex="0"
                    class="m3-slider__handle"
                    v-bind="ariaOptionsToAttrs({
                        ...ariaHandle,
                        ...ariaHandleMax,
                    })"
                    @keydown="onKeyDownForMax"
                    @mousedown.left="onStartDragging('max')"
                    @touchstart="onStartDragging('max')"
                />

                <span
                    v-if="valueIndicator && draggingHandle === 'max' && !disabled"
                    class="m3-slider__indicator"
                    aria-hidden="true"
                >
                    <span :title="String(current[1])" class="m3-slider__indicator-text">{{ current[1] }}</span>
                </span>
            </div>

            <div
                v-if="type !== 'single'"
                ref="fillerMin"
                :style="segmentStyle(0, activeStart)"
                :class="{
                    'm3-slider__filler': true,
                    'm3-slider__filler_min': true,
                    'm3-slider__filler_empty': activeStart === 0,
                }"
            />

            <div
                ref="fillerActive"
                :style="segmentStyle(activeStart, activeEnd - activeStart)"
                :class="{
                    'm3-slider__filler': true,
                    'm3-slider__filler_active': true,
                    'm3-slider__filler_empty': activeStart === activeEnd,
                }"
            >
                <span
                    v-if="$slots.icon
                        && type === 'single'
                        && iconPlacement === 'active'
                        && size !== 'xs'
                        && size !== 'sm'"
                    class="m3-slider__icon"
                    aria-hidden="true"
                >
                    <slot name="icon" />
                </span>
            </div>

            <div
                ref="fillerMax"
                :style="segmentStyle(activeEnd, 100 - activeEnd)"
                :class="{
                    'm3-slider__filler': true,
                    'm3-slider__filler_max': true,
                    'm3-slider__filler_empty': activeEnd === 100,
                }"
            >
                <span
                    v-if="$slots.icon
                        && type === 'single'
                        && iconPlacement === 'inactive'
                        && size !== 'xs'
                        && size !== 'sm'"
                    class="m3-slider__icon"
                    aria-hidden="true"
                >
                    <slot name="icon" />
                </span>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import type { ElementReference } from '@modulify/m3-foundation/types/dom'
import type { PropType } from 'vue'

import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  reactive,
  ref,
  watch,
} from 'vue'

import { useAnimationFrame } from '@/composables/animation'
import { useResizeObserver } from '@/composables/observer'

type AriaOptions = {
  label?: string;
  labelledBy?: string;
}

const props = defineProps({
  type: {
    type: String as PropType<'single' | 'centered' | 'range'>,
    default: 'single',
  },

  value: {
    type: null as unknown as PropType<number | [number, number] | null>,
    default: null,
  },

  min: {
    type: Number,
    default: 0,
  },

  max: {
    type: Number,
    default: 100,
  },

  step: {
    type: Number,
    validator: (step: number) => step >= 0,
    default: 0,
  },

  disabled: {
    type: Boolean,
    default: false,
  },

  orientation: {
    type: String as PropType<'horizontal' | 'vertical'>,
    default: 'horizontal',
  },

  size: {
    type: String as PropType<'xs' | 'sm' | 'md' | 'lg' | 'xl'>,
    default: 'xs',
  },

  ariaHandle: {
    type: Object as PropType<AriaOptions>,
    default: () => ({}),
  },

  ariaHandleMin: {
    type: Object as PropType<AriaOptions>,
    default: () => ({}),
  },

  ariaHandleMax: {
    type: Object as PropType<AriaOptions>,
    default: () => ({}),
  },

  valueIndicator: {
    type: Boolean,
    default: false,
  },

  stopIndicators: {
    type: String as PropType<'all' | 'ends' | 'none'>,
    default: 'ends',
  },
})

const emit = defineEmits([
  'update:value',
])

const ariaOptionsToAttrs = (options: AriaOptions): {
  'aria-label'?: string;
  'aria-labelledby'?: string;
} => {
  return {
    ...(options.label ? { 'aria-label': options.label } : {}),
    ...(options.labelledBy ? { 'aria-labelledby': options.labelledBy } : {}),
  }
}

const restrict = (value: number, [min, max]: [number, number]) => Math.max(Math.min(max, value), min)

const current = computed(() => {
  if (Array.isArray(props.value)) {
    return props.value
  }

  return props.value === null
    ? [props.min, props.type === 'centered' ? restrict(0, [props.min, props.max]) : props.max]
    : [props.value, props.value]
})

const dragging = reactive({
  min: null as number | null,
  max: null as number | null,
})
const draggingHandle = ref<'min' | 'max' | null>(null)

const percentageOf = (value: number) => {
  const denominator = props.max - props.min

  if (denominator === 0) return 0

  return 100 * (restrict(value, [props.min, props.max]) - props.min) / denominator
}

const percentage = computed(() => {
  const [_min, _max] = current.value

  return {
    min: dragging.min ?? percentageOf(_min),
    max: dragging.max ?? percentageOf(_max),
  }
})

const center = computed(() => percentageOf(0))
const activeStart = computed(() => props.type === 'range'
  ? percentage.value.min
  : props.type === 'centered' ? Math.min(center.value, percentage.value.max) : 0)
const activeEnd = computed(() => props.type === 'centered'
  ? Math.max(center.value, percentage.value.max)
  : percentage.value.max)
const trackLength = ref(0)
const iconPlacement = computed(() => {
  const length = trackLength.value || 320
  const iconSize = props.size === 'xl' ? 32 : 24
  const minimum = iconSize + 20
  const endAllowance = 8 - 6

  if ((activeEnd.value - activeStart.value) * length / 100 + endAllowance >= minimum) {
    return 'active'
  }

  if ((100 - activeEnd.value) * length / 100 + endAllowance >= minimum) {
    return 'inactive'
  }

  return null
})

const segmentStyle = (start: number, length: number) => ({
  '--start': `${start}%`,
  '--percentage': `${length}%`,
})

const root = ref<HTMLDivElement | null>(null)
const track = ref<HTMLElement | null>(null)

defineExpose({
  get el () { return root.value },
} satisfies ElementReference<HTMLDivElement>)
const fillerActive = ref<HTMLElement | null>(null)
const fillerMax = ref<HTMLElement | null>(null)
const fillerMin = ref<HTMLElement | null>(null)
const handleMax = ref<HTMLElement | null>(null)
const handleMin = ref<HTMLElement | null>(null)
const notches = ref<Array<HTMLElement | null>>([])
const keys = {
  space: false,
}

const setNotchAt = (index: number, el: unknown) => {
  notches.value[index] = el instanceof HTMLElement ? el : null
}

const steps = computed(() => {
  const steps: number[] = []

  if (props.step > 0) {
    let next = props.min + props.step
    while (next < props.max) {
      steps.push(next)
      next += props.step
    }
  }

  return steps
})

const distance = (a: number, b: number) => Math.abs(a - b)
const closerToMin = (value: number, [min, max]: [number, number]): boolean => {
  return distance(value, min) < distance(value, max) || min === max && value < min
}
const nearest = (value: number) => {
  if (props.step > 0) {
    let prev = props.min
    while (prev + props.step < value) {
      prev += props.step
    }

    const next = prev + props.step

    return distance(value, prev) < distance(value, next) ? prev : next
  }

  return value
}

const onNotchMaxClick = () => {
  if (props.disabled) {
    return
  }

  props.type !== 'range'
    ? emit('update:value', props.max)
    : emit('update:value', [current.value[0], props.max])
}

const onNotchMinClick = () => {
  if (props.disabled) {
    return
  }

  props.type !== 'range'
    ? emit('update:value', props.min)
    : emit('update:value', [props.min, current.value[1]])
}

const onNotchClick = (value: number, index: number) => {
  if (notches.value[index]?.classList.contains('m3-slider__notch_hidden') || props.disabled) {
    return
  }

  if (props.type !== 'range') {
    emit('update:value', value)
    return
  }

  const [min, max] = current.value

  const range = closerToMin(value, [min, max])
    ? [value, max]
    : [min, value]

  emit('update:value', range)
}

const getEventPosition = (event: MouseEvent | TouchEvent) => {
  const touch = 'touches' in event ? event.touches[0] : null

  return props.orientation === 'vertical'
    ? 'clientY' in event ? event.clientY : touch?.clientY ?? null
    : 'clientX' in event ? event.clientX : touch?.clientX ?? null
}

const getEventShare = (event: MouseEvent | TouchEvent) => {
  const _track = track.value
  if (!_track) {
    return null
  }

  const rect = _track.getBoundingClientRect()
  const vertical = props.orientation === 'vertical'
  const length = vertical ? _track.offsetHeight : _track.offsetWidth
  const position = getEventPosition(event)

  if (length <= 0 || position === null) {
    return null
  }

  const reverse = vertical || getComputedStyle(_track).direction === 'rtl'
  const share = reverse
    ? ((vertical ? rect.bottom : rect.right) - position) / length
    : (position - rect.left) / length

  return restrict(share, [0, 1])
}

const getEventValue = (event: MouseEvent | TouchEvent) => {
  const share = getEventShare(event)

  if (share === null) {
    return null
  }

  return nearest(props.min + (props.max - props.min) * share)
}

const onTrackClick = (event: MouseEvent) => {
  if (props.disabled || (event.target as HTMLElement).closest('.m3-slider__handle, .m3-slider__notch')) {
    return
  }

  const next = getEventValue(event)

  if (next === null) {
    return
  }

  if (props.type !== 'range') {
    emit('update:value', next)
    return
  }

  const [min, max] = current.value

  emit('update:value', closerToMin(next, [min, max])
    ? [next, max]
    : [min, next])
}

const stepFor = (leap: boolean) => {
  const step = distance(props.min, props.max) / 100
  return props.step > 0 ? props.step : leap ? 10 * step : step
}
const nextFor = (value: number, stepOrLeap: number | boolean) => {
  const step = typeof stepOrLeap === 'boolean' ? stepFor(stepOrLeap) : stepOrLeap
  const next = value + step

  return distance(next, props.max) < step ? props.max : next
}

const rangeBy = (value: number, step: number): [number, number] => {
  const restricted = restrict(value, [props.min, props.max])

  if (step > 0) {
    let prev = props.min
    while (prev + step < restricted) {
      prev += step
    }

    return [prev, nextFor(prev, step)]
  }

  return [restricted, restricted]
}

const setValueMax = (value: number) => {
  if (props.type === 'range') {
    const [min] = current.value
    emit('update:value', [min, Math.max(min, value)])
  } else {
    emit('update:value', value)
  }
}

const setValueMin = (value: number) => {
  const [, max] = current.value
  emit('update:value', [Math.min(value, max), max])
}

const onKeyDownForMax = (event: KeyboardEvent) => {
  if (props.disabled) return

  const [, valueMax] = current.value
  const [rangeMin, rangeMax] = rangeBy(valueMax, stepFor(keys.space))

  const direction = arrowDirection(event)

  if (direction < 0) {
    setValueMax(rangeMin)
  } else if (direction > 0) {
    setValueMax(rangeMax === valueMax ? nextFor(rangeMax, keys.space) : rangeMax)
  } else if (event.code === 'End') {
    setValueMax(props.max)
  } else if (event.code === 'Home') {
    setValueMax(props.min)
  }

  if (direction !== 0 || event.code === 'Home' || event.code === 'End') {
    event.preventDefault()
  }
}

const arrowDirection = (event: KeyboardEvent): -1 | 0 | 1 => {
  if (props.orientation === 'vertical') {
    if (event.code === 'ArrowDown') {
      return -1
    }

    if (event.code === 'ArrowUp') {
      return 1
    }

    return 0
  }

  const rtl = getComputedStyle(event.currentTarget as HTMLElement).direction === 'rtl'

  if (event.code === 'ArrowLeft') {
    return rtl ? 1 : -1
  }

  if (event.code === 'ArrowRight') {
    return rtl ? -1 : 1
  }

  return 0
}

const onMoveMax = (event: MouseEvent | TouchEvent) => {
  const value = getEventValue(event)
  if (value === null) return

  const [min] = current.value

  if (props.type === 'range' && value < min) {
    draggingHandle.value = 'min'
    dragging.min = percentageOf(value)
    dragging.max = null
    emit('update:value', [value, min])
    nextTick(() => dragging.min = null)

    return
  }

  dragging.max = percentageOf(value)
  setValueMax(value)

  nextTick(() => dragging.max = null)
}

const onKeyDownForMin = (event: KeyboardEvent) => {
  if (props.disabled) return

  const [valueMin] = current.value
  const [rangeMin, rangeMax] = rangeBy(valueMin, stepFor(keys.space))

  const direction = arrowDirection(event)

  if (direction < 0) {
    setValueMin(rangeMin)
  } else if (direction > 0) {
    setValueMin(rangeMax === valueMin ? nextFor(rangeMax, keys.space) : rangeMax)
  } else if (event.code === 'End') {
    setValueMin(props.max)
  } else if (event.code === 'Home') {
    setValueMin(props.min)
  }

  if (direction !== 0 || event.code === 'Home' || event.code === 'End') {
    event.preventDefault()
  }
}

const onMoveMin = (event: MouseEvent | TouchEvent) => {
  if (props.type !== 'range') {
    return
  }

  const value = getEventValue(event)
  if (value === null) return

  const [, max] = current.value

  if (value > max) {
    draggingHandle.value = 'max'
    dragging.max = percentageOf(value)
    dragging.min = null
    emit('update:value', [max, value])
    nextTick(() => dragging.max = null)

    return
  }

  dragging.min = percentageOf(value)
  setValueMin(value)
  nextTick(() => dragging.min = null)
}

const onMove = (event: MouseEvent | TouchEvent) => {
  if (draggingHandle.value === 'min') {
    onMoveMin(event)
  } else {
    onMoveMax(event)
  }
}

const stopDragging = () => {
  draggingHandle.value = null
  window.removeEventListener('mousemove', onMove)
  window.removeEventListener('mouseup', stopDragging)
  window.removeEventListener('touchmove', onMove)
  window.removeEventListener('touchend', stopDragging)
  window.removeEventListener('touchcancel', stopDragging)
}

const onStartDragging = (handle: 'min' | 'max') => {
  if (props.disabled) {
    return
  }

  draggingHandle.value = handle
  window.addEventListener('mousemove', onMove)
  window.addEventListener('mouseup', stopDragging)
  window.addEventListener('touchmove', onMove)
  window.addEventListener('touchend', stopDragging)
  window.addEventListener('touchcancel', stopDragging)
}

const inRange = (value: number, [min, max]: [number, number]) => {
  return min <= value && value <= max
}

const toGap = (rect: DOMRect): [number, number] => props.orientation === 'vertical'
  ? [rect.top, rect.bottom]
  : [rect.left, rect.right]

const updateNotches = () => {
  const _active = fillerActive.value?.getBoundingClientRect()
  const _max = handleMax.value?.getBoundingClientRect()
  const _min = handleMin.value?.getBoundingClientRect()
  const centerOf = (rect: DOMRect): number | null => {
    const [start, end] = toGap(rect)

    return end > start ? (start + end) / 2 : null
  }

  notches.value.forEach((notch) => {
    if (!notch) {
      return
    }

    const marker = notch.firstElementChild?.getBoundingClientRect()

    if (!marker) {
      return
    }

    const position = props.orientation === 'vertical'
      ? (marker.top + marker.bottom) / 2
      : (marker.left + marker.right) / 2
    const maxCenter = _max && centerOf(_max)
    const minCenter = _min && centerOf(_min)
    const hidden = maxCenter != null && distance(position, maxCenter) < 10 ||
      minCenter != null && distance(position, minCenter) < 10

    notch.classList.toggle('m3-slider__notch_active', _active && inRange(position, toGap(_active)))
    notch.classList.toggle('m3-slider__notch_hidden', hidden)

    notch.setAttribute('aria-hidden', hidden ? 'true' : 'false')
  })
}

const resizeUpdateFrame = useAnimationFrame()

const resizeObserver = useResizeObserver(
  [track, fillerActive, handleMax, handleMin],
  () => {
    resizeUpdateFrame.request(() => {
      if (track.value) {
        trackLength.value = props.orientation === 'vertical' ? track.value.offsetHeight : track.value.offsetWidth
      }

      updateNotches()
    })
  }
)

watch([steps, () => props.stopIndicators], () => {
  nextTick(updateNotches)
})

watch([percentage, activeStart, activeEnd], updateNotches, { flush: 'post' })

watch(() => props.disabled, (disabled) => {
  if (disabled) {
    stopDragging()
  }
})

watch(handleMin, () => {
  resizeObserver.unobserve()
  resizeObserver.observe()
}, { flush: 'post' })

onMounted(() => {
  updateNotches()
  resizeObserver.observe()
})

onBeforeUnmount(() => {
  stopDragging()
})
</script>

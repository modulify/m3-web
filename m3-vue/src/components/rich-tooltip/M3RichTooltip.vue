<template>
    <M3Popper
        ref="root"
        :target="target"
        :shown="shown"
        :target-triggers="targetTriggersActual"
        :popper-triggers="popperTriggersActual"
        :hide-on-miss-click="hideOnMissClickActual"
        :disabled="disabled"
        :delay="delayActual"
        :detach-timeout="detachTimeout"
        :placement="placement"
        :strategy="strategy"
        :boundary="boundary"
        :container="container"
        :overflow="overflow"
        :shift-step="8"
        :offset-main-axis="offsetMainAxis"
        :offset-cross-axis="offsetCrossAxis"
        class="m3-rich-tooltip"
        v-bind="rootAttrs"
    >
        <div class="m3-rich-tooltip__content">
            <h3
                v-if="'heading' in $slots"
                :id="headingId"
                class="m3-rich-tooltip__heading"
            >
                <slot name="heading" />
            </h3>

            <slot />
        </div>

        <div
            v-if="'footer' in $slots"
            class="m3-rich-tooltip__footer"
        >
            <slot name="footer" />
        </div>
    </M3Popper>
</template>

<script lang="ts" setup>
import type { Boundary } from '@floating-ui/dom'
import type { Delay } from '@modulify/m3-foundation/types/components/popper'
import type { ElementReference } from '@modulify/m3-foundation/types/dom'
import type { M3PopperInstance } from '@/components/popper'
import type { OverflowBehavior } from '@modulify/m3-foundation/types/components/popper'
import type { Placement } from '@floating-ui/dom'
import type { PropType, Ref } from 'vue'
import type { Strategy } from '@floating-ui/dom'
import type {
  Trigger,
  TriggerSchema,
} from '@modulify/m3-foundation/types/components/popper'

import { isBoundary, isDelay } from '@modulify/m3-foundation/lib/popper/predicates'
import { isHTMLElement } from '@modulify/m3-foundation/lib/predicates'
import { isNull } from '@modulify/validator/predicates'
import { isNumeric } from '@modulify/m3-foundation/lib/predicates'
import {
  isOverflowBehavior,
  isPlacement,
} from '@modulify/m3-foundation/lib/popper/predicates'
import { isString } from '@modulify/validator/predicates'
import { isTriggerOptions } from '@modulify/m3-foundation/lib/popper/predicates'
import { mergeIdRefs } from '@modulify/m3-foundation/lib/dom'
import { Or } from '@modulify/validator/predicates'

import {
  computed,
  ref,
  useAttrs,
  useSlots,
} from 'vue'

import { M3Popper } from '@/components/popper'

import { useId } from '@/composables/id'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  target: {
    type: [Function, Object] as PropType<(() => Element | null) | Ref<Element | null>>,
    required: true,
  },

  targetTriggers: {
    type: [Array, Object] as PropType<Trigger[] | TriggerSchema>,
    validator: isTriggerOptions,
    default: undefined,
  },

  popperTriggers: {
    type: [Array, Object] as PropType<Trigger[] | TriggerSchema>,
    validator: isTriggerOptions,
    default: undefined,
  },

  persistent: {
    type: Boolean,
    default: false,
  },

  shown: {
    type: Boolean,
    default: false,
  },

  hideOnMissClick: {
    type: Boolean as PropType<boolean | null>,
    default: null,
  },

  placement: {
    type: String as PropType<Placement>,
    validator: isPlacement,
    default: 'bottom-start' as Placement,
  },

  strategy: {
    type: String as PropType<Strategy>,
    default: 'absolute' as Strategy,
  },

  boundary: {
    type: null as unknown as PropType<Boundary>,
    validator: isBoundary,
    default: 'clippingAncestors' as Boundary,
  },

  container: {
    type: null as unknown as PropType<string | HTMLElement>,
    validator: Or(isString, isHTMLElement) as (value: unknown) => boolean,
    default: undefined,
  },

  offsetMainAxis: {
    type: [Number, String],
    validator: isNumeric,
    default: 8,
  },

  offsetCrossAxis: {
    type: [Number, String],
    validator: isNumeric,
    default: 0,
  },

  overflow: {
    type: Array as PropType<OverflowBehavior[]>,
    validator: isOverflowBehavior,
    default: (): OverflowBehavior[] => ['flip', 'shift', 'hide'],
  },

  delay: {
    type: [Number, String, Object] as PropType<number | string | Delay>,
    validator: isDelay,
    default: undefined,
  },

  disabled: {
    type: Boolean,
    default: false,
  },

  detachTimeout: {
    type: null as unknown as PropType<number | string | null>,
    validator: Or(isNull, isNumeric) as (value: unknown) => boolean,
    default: 5000,
  },
})

const attrs = useAttrs()
const slots = useSlots()
const root = ref<M3PopperInstance | null>(null)
const headingId = useId('m3-rich-tooltip-heading')
const targetTriggersActual = computed<Trigger[] | TriggerSchema>(() => props.targetTriggers ?? (
  props.persistent ? ['click'] : ['hover', 'focus', 'hold']
))
const popperTriggersActual = computed<Trigger[] | TriggerSchema>(() => props.popperTriggers ?? (
  props.persistent ? [] : ['hover', 'focus']
))
const hideOnMissClickActual = computed(() => props.hideOnMissClick ?? props.persistent)
const delayActual = computed(() => props.delay ?? (props.persistent ? 0 : { hide: 1500 }))

const rootAttrs = computed(() => {
  const role = attrs.role ?? ('footer' in slots ? 'dialog' : 'tooltip')
  const labelledBy = typeof attrs['aria-labelledby'] === 'string'
    ? attrs['aria-labelledby']
    : undefined

  return {
    ...attrs,
    role,
    'aria-labelledby': role === 'dialog'
      && 'heading' in slots
      && (attrs['aria-label'] === undefined || labelledBy !== undefined)
      ? mergeIdRefs(labelledBy, headingId.value)
      : labelledBy,
  }
})

defineExpose({
  get el () { return root.value?.el ?? null },
} satisfies ElementReference)
</script>

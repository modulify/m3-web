<template>
    <M3FabButton
        :id="uid"
        ref="trigger"
        :variant="props.variant"
        :size="props.size"
        :disabled="props.disabled"
        :aria-label="props.menuLabel"
        :aria-expanded="state.open && !props.disabled"
        :aria-controls="uid + '-menu'"
        :aria-haspopup="compact ? undefined : 'menu'"
        :aria-hidden="compact && state.open && !props.disabled ? true : undefined"
        :tabindex="compact && state.open && !props.disabled ? -1 : undefined"
        :class="{
            'm3-fab-menu__anchor': compact,
            'm3-fab-menu__anchor_open': compact && state.open && !props.disabled,
        }"
        v-bind="$attrs"
    >
        <slot><M3Icon name="add" /></slot>
    </M3FabButton>

    <M3Popper
        v-if="compact"
        :id="uid + '-menu'"
        ref="compactPanel"
        :target="() => trigger?.el ?? null"
        :shown="state.open && !props.disabled"
        :disabled="props.disabled"
        :target-triggers="['click']"
        :offset-main-axis="-56"
        :style="{ '--m3-fab-menu-available': available + 'px', direction }"
        :class="{
            'm3-fab-menu': true,
            'm3-fab-menu_secondary': color === 'secondary',
            'm3-fab-menu_tertiary': color === 'tertiary',
            'm3-fab-menu_md': props.size === 'md',
            'm3-fab-menu_lg': props.size === 'lg',
        }"
        :aria-label="props.menuLabel"
        :placement="direction === 'rtl' ? 'top-start' : 'top-end'"
        role="group"
        hide-on-miss-click
        @hide="onCompactHide"
        @update:shown="onCompactToggle"
    >
        <M3FabButton
            ref="closer"
            :variant="color"
            :aria-label="props.closeLabel"
            :aria-expanded="state.open && !props.disabled"
            :aria-controls="uid + '-menu'"
            class="m3-fab-menu__close"
            @click="toggle(false)"
        >
            <M3Icon name="close" />
        </M3FabButton>

        <div class="m3-fab-menu__actions">
            <M3Button
                v-for="(action, index) in props.actions"
                :key="index"
                :disabled="action.disabled"
                :aria-label="action.label"
                :style="{
                    '--m3-fab-menu-order': props.actions.length - index - 1,
                    '--m3-fab-menu-exit-order': index,
                }"
                size="md"
                class="m3-fab-menu__action"
                @click="select(action)"
            >
                <M3Icon v-if="action.icon" :name="action.icon" />
                {{ action.label }}
            </M3Button>
        </div>
    </M3Popper>

    <M3Menu
        v-else
        :id="uid + '-menu'"
        :target="() => trigger?.el ?? null"
        :shown="state.open && !props.disabled"
        :disabled="props.disabled"
        :placement="props.placement"
        :offset-main-axis="4"
        @update:shown="toggle"
    >
        <slot :close="() => toggle(false)" name="menu" />
    </M3Menu>
</template>

<script lang="ts" setup>
import type { Action } from '@modulify/m3-foundation/types/components/fab-menu'
import type { ElementReference, Interactable } from '@modulify/m3-foundation/types/dom'
import type { Layout } from '@modulify/m3-foundation/types/components/fab-menu'
import type { M3PopperInstance } from '@/components/popper'
import type { Placement } from '@floating-ui/dom'
import type { PropType } from 'vue'

import {
  computed,
  nextTick,
  onMounted,
  onUnmounted,
  reactive,
  ref,
  watch,
} from 'vue'

import { isId } from '@modulify/m3-foundation/lib/predicates'
import { isPlacement } from '@modulify/m3-foundation/lib/popper/predicates'
import { isUndefined } from '@modulify/validator/predicates'
import { Or } from '@modulify/validator/predicates'

import { M3Button } from '@/components/button'
import { M3FabButton } from '@/components/fab-button'
import { M3Icon } from '@/components/icon'
import { M3Menu } from '@/components/menu'
import { M3Popper } from '@/components/popper'
import { useId } from '@/composables/id'

import {
  size as sizeProp,
  variant as variantProp,
} from '@/components/fab-button/properties'

defineOptions({ inheritAttrs: false })

interface FabMenuAction extends Action {
  onSelect?: () => void;
}

const props = defineProps({
  id: {
    type: null as unknown as PropType<string | undefined>,
    validator: Or(isId, isUndefined) as (value: unknown) => boolean,
    default: undefined,
  },

  menuLabel: {
    type: String,
    required: true,
  },

  actions: {
    type: Array as PropType<FabMenuAction[]>,
    default: () => [],
  },

  layout: {
    type: String as PropType<Layout>,
    default: 'web',
  },

  closeLabel: {
    type: String,
    default: 'Close menu',
  },

  variant: variantProp,

  size: sizeProp,

  placement: {
    type: String as PropType<Placement>,
    validator: isPlacement,
    default: 'top-end',
  },

  open: {
    type: Boolean as PropType<boolean | undefined>,
    default: undefined,
  },

  disabled: {
    type: Boolean,
    default: false,
  },
})

defineSlots<{
  default?: () => unknown;
  menu?: (controls: { close: () => void }) => unknown;
}>()

const emit = defineEmits<{
  'toggle': [value: boolean];
  'update:open': [value: boolean];
}>()

const uid = useId('m3-fab-menu', () => props.id)
const trigger = ref<(ElementReference & Interactable) | null>(null)
const closer = ref<(ElementReference & Interactable) | null>(null)
const compactPanel = ref<M3PopperInstance | null>(null)
const available = ref(0)
const direction = ref<'ltr' | 'rtl'>('ltr')
const compact = computed(() => props.layout === 'compact')
const color = computed(() => {
  if (props.variant.startsWith('secondary')) return 'secondary'
  if (props.variant.startsWith('tertiary')) return 'tertiary'
  return 'primary'
})
const state = reactive({
  open: props.open ?? false,
})

watch(() => props.open, open => {
  if (open !== undefined && open !== state.open) {
    state.open = open
  }
})

const toggle = (open: boolean) => {
  state.open = open
  emit('update:open', open)
  emit('toggle', open)
}

const measure = () => {
  if (compact.value && state.open && trigger.value?.el) {
    available.value = Math.max(0, Math.floor(trigger.value.el.getBoundingClientRect().top - 16))
    direction.value = getComputedStyle(trigger.value.el).direction === 'rtl' ? 'rtl' : 'ltr'
  }
}

watch(() => [compact.value, state.open], async () => {
  await nextTick()
  measure()
})

onMounted(() => {
  window.addEventListener('resize', measure)
  window.addEventListener('scroll', measure, true)
  measure()
})

onUnmounted(() => {
  window.removeEventListener('resize', measure)
  window.removeEventListener('scroll', measure, true)
})

const onCompactToggle = (open: boolean) => {
  toggle(open)
  if (open) requestAnimationFrame(() => closer.value?.focus())
}

const onCompactHide = () => {
  if (compactPanel.value?.el?.contains(document.activeElement)) {
    requestAnimationFrame(() => trigger.value?.focus())
  }
}

const select = (action: FabMenuAction) => {
  if (action.disabled) return

  action.onSelect?.()
  toggle(false)
}

defineExpose({
  get el () { return trigger.value?.el ?? null },
  click: () => trigger.value?.click(),
  focus: () => trigger.value?.focus(),
  blur: () => trigger.value?.blur(),
} satisfies ElementReference & Interactable)
</script>

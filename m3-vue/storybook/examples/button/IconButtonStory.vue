<template>
    <M3Button v-m3-plain-tooltip="label" v-bind="$attrs" :aria-label="label">
        <M3Icon :name="icon" />
    </M3Button>
</template>

<script lang="ts" setup>
import { M3Button } from '@/components/button'
import { M3Icon } from '@/components/icon'
import { vM3PlainTooltip } from '@/components/plain-tooltip'

defineOptions({ inheritAttrs: false })

defineProps<{
  icon: string;
  label: string;
}>()
</script>

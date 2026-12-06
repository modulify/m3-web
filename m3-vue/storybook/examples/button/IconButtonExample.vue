<template>
    <span class="d-inline-flex align-items-center gap-4">
        <M3Button v-m3-plain-tooltip="favoriteLabel" :aria-label="favoriteLabel" appearance="filled" width="medium">
            <M3Icon name="favorite" />
        </M3Button>

        <M3Button
            v-m3-plain-tooltip="toggleLabel"
            :selected="selected"
            :aria-label="toggleLabel"
            appearance="filled"
            width="medium"
            toggleable
            @click="selected = !selected"
        >
            <M3Icon name="favorite" />
        </M3Button>
    </span>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import { M3Button } from '@/components/button'
import { M3Icon } from '@/components/icon'
import { vM3PlainTooltip } from '@/components/plain-tooltip'

defineProps<{
  favoriteLabel: string;
  toggleLabel: string;
}>()

const selected = ref(false)
</script>

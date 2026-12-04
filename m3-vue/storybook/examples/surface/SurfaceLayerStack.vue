<template>
    <main class="surface-layer-stack">
        <div class="surface-layer-stack__intro">
            <h1>{{ text.title }}</h1>
            <p>{{ text.description }}</p>
            <M3Button @click="first = true">
                {{ text.open }}
            </M3Button>
        </div>
        <M3SnackbarHost ref="snackbar" />

        <M3Surface
            :shown="first"
            :fill-width="false"
            :fill-height="false"
            :width="440"
            :inset-top="24"
            :inset-bottom="24"
            :rounding="28"
            max-width="calc(100vw - 48px)"
            mode="modal"
            anchor="center"
            variant="surface-container-high"
            @update:shown="value => { if (!value) closeFirst() }"
        >
            <div class="surface-layer-stack__dialog">
                <h2>{{ text.first }}</h2>
                <p>{{ text.firstDescription }}</p>

                <div class="surface-layer-stack__controls">
                    <M3Button
                        ref="menuTarget"
                        :aria-expanded="menuOpen"
                        appearance="tonal"
                        aria-haspopup="menu"
                    >
                        {{ text.menu }}
                    </M3Button>

                    <M3Menu
                        v-model:shown="menuOpen"
                        :target="() => menuTarget?.el ?? null"
                        :offset-main-axis="8"
                        placement="bottom-start"
                    >
                        <M3MenuItem @click="showMenuAction">
                            {{ text.menuAction }}
                        </M3MenuItem>
                    </M3Menu>

                    <M3Button appearance="outlined" @click="showSnackbar">
                        {{ text.snackbar }}
                    </M3Button>
                    <M3Button appearance="tonal" @click="second = true">
                        {{ text.next }}
                    </M3Button>
                </div>

                <div class="surface-layer-stack__actions">
                    <M3Button appearance="text" @click="closeFirst">
                        {{ text.close }}
                    </M3Button>
                </div>
            </div>
        </M3Surface>

        <M3Surface
            v-model:shown="second"
            :fill-width="false"
            :fill-height="false"
            :width="320"
            :inset-top="24"
            :inset-bottom="24"
            :rounding="28"
            max-width="calc(100vw - 48px)"
            mode="modal"
            anchor="center"
            variant="surface-container-high"
        >
            <div class="surface-layer-stack__dialog">
                <h2>{{ text.second }}</h2>
                <p>{{ text.secondDescription }}</p>
                <div class="surface-layer-stack__actions">
                    <M3Button appearance="text" @click="second = false">
                        {{ text.close }}
                    </M3Button>
                </div>
            </div>
        </M3Surface>
    </main>
</template>

<script setup lang="ts">
import type { ElementReference } from '@modulify/m3-foundation/types/dom'
import type { SnackbarHostMethods } from '@/components/snackbar'
import type { StorybookLocale } from '../../i18n'

import { computed, ref } from 'vue'

import { M3Button } from '@/components/button'
import { M3Menu, M3MenuItem } from '@/components/menu'
import { M3SnackbarHost } from '@/components/snackbar'
import { M3Surface } from '@/components/surface'

const props = defineProps<{ locale: StorybookLocale }>()

const copy = {
  'en-US': {
    title: 'UI layer stack',
    description: 'Open a dialog, then its menu, snackbar, and nested dialog. Escape closes the top interaction first.',
    open: 'Open first dialog',
    first: 'First dialog',
    firstDescription: 'The menu, snackbar, and next dialog each occupy a separate layer above this surface.',
    second: 'Second dialog',
    secondDescription: 'This dialog appears above the first one.',
    menu: 'Open menu',
    menuAction: 'Show confirmation',
    snackbar: 'Show snackbar',
    snackbarMessage: 'Saved in the first dialog',
    next: 'Open second dialog',
    close: 'Close',
  },
  'ru-RU': {
    title: 'Стек слоёв интерфейса',
    description: 'Откройте диалог, затем его меню, snackbar и вложенный диалог. Escape закрывает верхнее взаимодействие первым.',
    open: 'Открыть первый диалог',
    first: 'Первый диалог',
    firstDescription: 'Меню, snackbar и следующий диалог располагаются каждый на отдельном слое поверх этой поверхности.',
    second: 'Второй диалог',
    secondDescription: 'Этот диалог расположен поверх первого.',
    menu: 'Открыть меню',
    menuAction: 'Показать подтверждение',
    snackbar: 'Показать snackbar',
    snackbarMessage: 'Сохранено в первом диалоге',
    next: 'Открыть второй диалог',
    close: 'Закрыть',
  },
}

const text = computed(() => copy[props.locale])
const first = ref(false)
const second = ref(false)
const menuOpen = ref(false)
const menuTarget = ref<ElementReference | null>(null)
const snackbar = ref<SnackbarHostMethods | null>(null)

const closeFirst = () => {
  menuOpen.value = false
  second.value = false
  first.value = false
  snackbar.value?.dismiss()
}

const showSnackbar = () => {
  void snackbar.value?.show({ message: text.value.snackbarMessage, duration: null })
}

const showMenuAction = () => {
  menuOpen.value = false
  showSnackbar()
}
</script>

<style lang="scss" scoped>
@use '@modulify/m3-foundation/assets/stylesheets/basics/typography' as m3-typography;

.surface-layer-stack {
    min-block-size: 100vh;
    padding: 32px;
    box-sizing: border-box;
    color: var(--m3-sys-on-surface);
    background: var(--m3-sys-surface);
}

.surface-layer-stack__intro {
    max-inline-size: 560px;
}

.surface-layer-stack__intro h1 {
    margin-block: 0 16px;
    @include m3-typography.headline-small;
}

.surface-layer-stack__intro p {
    margin-block: 0 24px;
    color: var(--m3-sys-on-surface-variant);
    @include m3-typography.body-medium;
}

.surface-layer-stack__dialog {
    padding: 24px;
}

.surface-layer-stack__dialog h2 {
    margin: 0;
    @include m3-typography.headline-small;
}

.surface-layer-stack__dialog p {
    margin-block: 16px 0;
    color: var(--m3-sys-on-surface-variant);
    @include m3-typography.body-medium;
}

.surface-layer-stack__controls {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-block-start: 24px;
}

.surface-layer-stack__actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-block-start: 24px;
}
</style>

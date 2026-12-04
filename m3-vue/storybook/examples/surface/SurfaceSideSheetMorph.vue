<template>
    <div
        :data-sheet-modal="sideSheetModal ? 'true' : 'false'"
        data-testid="surface-morph-root"
        class="surface-side-sheet"
    >
        <M3SurfacePanel
            :fill-height="false"
            :height="72"
            :elevation="0"
            class="p-4"
            variant="surface-container"
        >
            <div class="surface-side-sheet__topbar-content">
                <div>
                    <strong>{{ text.heading }}</strong><p>{{ text.description }}</p>
                </div>

                <M3Button
                    :disabled="transitioning"
                    data-testid="surface-morph-toggle"
                    appearance="tonal"
                    @click="toggleSideSheetMode"
                >
                    {{ sideSheetModal ? text.switchDocked : text.switchModal }}
                </M3Button>
            </div>
        </M3SurfacePanel>

        <M3Navigation
            v-model:expanded="navExpanded"
            alignment="top"
            appearance="auto"
            class="surface-side-sheet__nav"
        >
            <template #top>
                <M3Button
                    :aria-label="text.openNavigation"
                    appearance="standard"
                    width="medium"
                    @click="navExpanded = true"
                >
                    <M3Icon name="menu" />
                </M3Button>
            </template>

            <M3NavigationTab
                :active="activeNavTab === 'inbox'"
                :label="text.inbox"
                @navigate="activeNavTab = 'inbox'; navExpanded = false"
            >
                <M3Icon name="inbox" />
            </M3NavigationTab>

            <M3NavigationTab
                :active="activeNavTab === 'boards'"
                :label="text.boards"
                @navigate="activeNavTab = 'boards'; navExpanded = false"
            >
                <M3Icon name="dashboard" />
            </M3NavigationTab>

            <M3NavigationTab
                :active="activeNavTab === 'archive'"
                :label="text.archive"
                @navigate="activeNavTab = 'archive'; navExpanded = false"
            >
                <M3Icon name="archive" />
            </M3NavigationTab>

            <M3NavigationTab
                :active="activeNavTab === 'lab'"
                :label="text.lab"
                @navigate="activeNavTab = 'lab'; navExpanded = false"
            >
                <M3Icon name="science" />
            </M3NavigationTab>
        </M3Navigation>

        <div class="surface-side-sheet__body">
            <div class="surface-side-sheet__workspace">
                <M3SurfacePanel
                    :fill-height="false"
                    :height="120"
                    :rounding="20"
                    :elevation="0"
                    class="surface-side-sheet__header-card"
                    variant="surface-container-lowest"
                >
                    <h3>{{ text.workspace }}</h3><p>{{ text.workspaceDescription }}</p>
                </M3SurfacePanel>

                <div
                    ref="layoutRoot"
                    data-testid="surface-morph-layout"
                    class="surface-side-sheet__layout"
                >
                    <main
                        data-testid="surface-morph-content-grid"
                        class="surface-side-sheet__content-grid"
                    >
                        <M3SurfacePanel
                            :fill-height="false"
                            :height="136"
                            :rounding="18"
                            :elevation="0"
                            class="surface-side-sheet__grid-surface"
                            variant="surface-container-lowest"
                        >
                            <strong>surface-container-lowest</strong>
                            <p>{{ text.read }}</p>
                        </M3SurfacePanel>

                        <M3SurfacePanel
                            :fill-height="false"
                            :height="136"
                            :rounding="18"
                            :elevation="1"
                            class="surface-side-sheet__grid-surface"
                            variant="surface-container-low"
                        >
                            <strong>surface-container-low</strong>
                            <p>{{ text.secondary }}</p>
                        </M3SurfacePanel>

                        <M3SurfacePanel
                            :fill-height="false"
                            :height="136"
                            :rounding="18"
                            :elevation="3"
                            class="surface-side-sheet__grid-surface"
                            variant="surface-container-high"
                        >
                            <strong>surface-container-high</strong>
                            <p>{{ text.contextual }}</p>
                        </M3SurfacePanel>

                        <M3SurfacePanel
                            :fill-height="false"
                            :height="136"
                            :rounding="18"
                            :elevation="0"
                            class="surface-side-sheet__grid-surface"
                            variant="surface-dim"
                        >
                            <strong>surface-dim</strong>
                            <p>{{ text.dim }}</p>
                        </M3SurfacePanel>
                    </main>

                    <div
                        ref="dockedHost"
                        :style="dockedHostStyle"
                        data-testid="surface-morph-docked-host"
                        class="surface-side-sheet__docked-host"
                    >
                        <M3SurfacePanel
                            v-if="dockedPanelShown"
                            :fill-width="true"
                            :fill-height="true"
                            :elevation="0"
                            :style="dockedPanelStyle"
                            data-testid="surface-morph-sheet"
                            data-panel-mode="docked"
                            overflow="auto"
                            class="surface-side-sheet__sheet surface-side-sheet__sheet_docked"
                            variant="surface-container-low"
                        >
                            <h3>{{ text.docked }}</h3><p>{{ text.dockedDescription }}</p><p>{{ text.interactive }}</p>
                            <p class="surface-side-sheet__meta">
                                Adaptive width: {{ sideSheetWidth }}px
                            </p>
                        </M3SurfacePanel>
                    </div>

                    <M3Surface
                        v-if="modalShown"
                        :transition-timing="PANEL_TRANSITION_EASING"
                        data-testid="surface-morph-sheet"
                        data-panel-mode="modal"
                        mode="modal"
                        class="surface-side-sheet__sheet surface-side-sheet__sheet_modal"
                        v-bind="modalPanelProps"
                        @dismiss="closeModalFromPanel"
                    >
                        <template v-if="sideSheetModal">
                            <div class="surface-side-sheet__modal-header">
                                <h3>{{ text.modal }}</h3>

                                <M3Button
                                    :disabled="transitioning"
                                    :aria-label="text.close"
                                    data-testid="surface-morph-close"
                                    appearance="standard"
                                    class="surface-side-sheet__modal-close"
                                    width="medium"
                                    @click="closeModalFromPanel"
                                >
                                    <M3Icon name="close" />
                                </M3Button>
                            </div>

                            <p>{{ text.layer }}</p><p>{{ text.modalDescription }}</p>
                            <p class="surface-side-sheet__meta">
                                Measured transition width: {{ modalPanelProps.width }}px
                            </p>
                        </template>
                    </M3Surface>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import type { StorybookLocale } from '../../i18n'

import { ref } from 'vue'

import { easing } from '@modulify/m3-foundation/lib/motion'

import { M3Button } from '@/components/button'
import { M3Icon } from '@/components/icon'
import { M3Navigation, M3NavigationTab } from '@/components/navigation'
import { M3Surface, M3SurfacePanel } from '@/components/surface'

import {
  useSurfaceSideSheetMorph,
} from '@/components/surface/orchestration/useSurfaceSideSheetMorph'

import { localize } from '../../i18n'

const props = defineProps<{ locale: StorybookLocale }>()
const text = localize(props.locale, {
  'en-US': {
    archive: 'Archive',
    boards: 'Boards',
    close: 'Close modal side sheet',
    contextual: 'Contextual utility content.',
    description: 'Docked sheet transitions into modal sheet with fixed width, right-edge anchoring, and full-height modal target.',
    dim: 'Low-brightness complementary content.',
    docked: 'Docked side sheet',
    dockedDescription: 'Coplanar layout participant with adaptive CSS width inside the layout host.',
    heading: 'Surface orchestration: side sheet morph',
    inbox: 'Inbox',
    interactive: 'Main content remains interactive.',
    lab: 'Lab',
    layer: 'Layer rebind: docked layer to modal layer.',
    modal: 'Modal side sheet',
    modalDescription: 'Stable modal state stays in overlay, while docked state remains layout-driven.',
    openNavigation: 'Open navigation',
    read: 'Read-heavy content block in the page flow.',
    secondary: 'Secondary block with mild emphasis.',
    switchDocked: 'Switch to docked sheet',
    switchModal: 'Switch to modal sheet',
    workspace: 'Workspace surfaces',
    workspaceDescription: 'Static blocks keep flow while side-sheet changes modality.',
  },
  'ru-RU': {
    archive: 'Архив',
    boards: 'Доски',
    close: 'Закрыть модальную панель',
    contextual: 'Контекстное вспомогательное содержимое.',
    description: 'Закреплённая панель переходит в полноразмерную модальную панель фиксированной ширины у правого края.',
    dim: 'Дополнительное содержимое с пониженной яркостью.',
    docked: 'Закреплённая боковая панель',
    dockedDescription: 'Участник общей компоновки с адаптивной CSS-шириной внутри контейнера.',
    heading: 'Управление поверхностью: преобразование боковой панели',
    inbox: 'Входящие',
    interactive: 'Основное содержимое остаётся интерактивным.',
    lab: 'Лаборатория',
    layer: 'Переназначение слоя: из закреплённого в модальный.',
    modal: 'Модальная боковая панель',
    modalDescription: 'Модальное состояние остаётся в overlay, а закреплённое управляется компоновкой.',
    openNavigation: 'Открыть навигацию',
    read: 'Блок для чтения в потоке страницы.',
    secondary: 'Вторичный блок с умеренным акцентом.',
    switchDocked: 'Переключить в закреплённый режим',
    switchModal: 'Переключить в модальный режим',
    workspace: 'Поверхности рабочего пространства',
    workspaceDescription: 'Статичные блоки остаются в потоке при смене режима панели.',
  },
})

const PANEL_TRANSITION_EASING = easing.standard

const navExpanded = ref(false)
const activeNavTab = ref<'inbox' | 'boards' | 'archive' | 'lab'>('inbox')
const {
  sideSheetModal,
  sideSheetWidth,
  modalShown,
  dockedPanelShown,
  transitioning,
  dockedHost,
  layoutRoot,
  dockedHostStyle,
  dockedPanelStyle,
  modalPanelProps,
  toggleSideSheetMode,
  closeModalFromPanel,
} = useSurfaceSideSheetMorph()
</script>

<style lang="scss" scoped>
@use '@modulify/m3-foundation/assets/stylesheets/basics/motion' as m3-motion;
@use '@modulify/m3-foundation/assets/stylesheets/basics/typography' as m3-typography;

.surface-side-sheet {
    --surface-scene-bg-0: var(--m3-sys-surface, var(--md-sys-color-surface, #fef7ff));
    --surface-scene-bg-1: var(--m3-sys-surface-container-low, var(--md-sys-color-surface-container-low, #f7f2fa));
    --surface-accent-a: color-mix(in srgb, var(--m3-sys-primary, var(--md-sys-color-primary, #6750a4)) 18%, transparent);
    --surface-accent-b: color-mix(in srgb, var(--m3-sys-secondary, var(--md-sys-color-secondary, #625b71)) 16%, transparent);
    --surface-border: var(--m3-sys-outline-variant, var(--md-sys-color-outline-variant, rgba(73, 69, 79, 0.2)));
    --surface-shadow-color: color-mix(in srgb, var(--m3-sys-shadow, #000000) 22%, transparent);
    --surface-layout-bg: var(--m3-sys-surface-container, var(--md-sys-color-surface-container, #f3edf7));
    --surface-grid-bg: var(--m3-sys-surface-container-low, var(--md-sys-color-surface-container-low, #f7f2fa));
    --surface-panel-transition-ms: #{m3-motion.duration('medium2')};
    --surface-panel-transition-easing: #{m3-motion.easing('standard')};
    min-block-size: 100vh;
    background:
        radial-gradient(circle at 8% 0%, var(--surface-accent-a), transparent 42%),
        radial-gradient(circle at 92% 0%, var(--surface-accent-b), transparent 44%),
        linear-gradient(180deg, var(--surface-scene-bg-0) 0%, var(--surface-scene-bg-1) 100%);
    color: var(--m3-sys-on-surface, var(--md-sys-color-on-surface, #1d1b20));
}

.surface-side-sheet__topbar-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}

.surface-side-sheet__topbar-content strong {
    display: block;
    @include m3-typography.label-large;
}

.surface-side-sheet__topbar-content p {
    margin-block: 4px 0;
    margin-inline: 0;
    @include m3-typography.body-small;
    opacity: 0.82;
}

.surface-side-sheet__body {
    display: flex;
    block-size: calc(100vh - 72px - var(--m3-navigation-content-inset-block-end, 0px));
    padding-inline-start: var(--m3-navigation-content-inset-inline-start, 80px);
}

:global(.surface-side-sheet__nav.m3-navigation:not(.m3-navigation_bar)) {
    inset-block-start: 72px;
    block-size: calc(100vh - 72px);
}

.surface-side-sheet__workspace {
    flex: 1 1 auto;
    min-inline-size: 0;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.surface-side-sheet__header-card {
    padding: 18px;
}

.surface-side-sheet__header-card h3 {
    margin-block: 0 8px;
    margin-inline: 0;
    @include m3-typography.title-medium;
}

.surface-side-sheet__header-card p {
    margin: 0;
    @include m3-typography.body-small;
}

.surface-side-sheet__layout {
    min-block-size: 440px;
    display: flex;
    overflow: hidden;
    border-radius: 20px;
    background: var(--surface-layout-bg);
    box-shadow: 0 14px 28px var(--surface-shadow-color);
}

.surface-side-sheet__content-grid {
    flex: 1 1 auto;
    min-inline-size: 0;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: min-content;
    gap: 12px;
    padding: 14px;
    align-content: flex-start;
    align-items: start;
    background: var(--surface-grid-bg);
}

.surface-side-sheet__content-grid > .surface-side-sheet__grid-surface {
    padding: 18px;
}

.surface-side-sheet__content-grid p {
    margin-block: 6px 0;
    margin-inline: 0;
    @include m3-typography.body-small;
}

.surface-side-sheet__docked-host {
    flex: 0 0 auto;
    min-inline-size: 0;
    display: flex;
    overflow: hidden;
    border-left: 1px solid var(--surface-border);
    transition: width var(--surface-panel-transition-ms) var(--surface-panel-transition-easing);
}

@media (prefers-reduced-motion: reduce) {
    .surface-side-sheet__docked-host {
        transition: none;
    }
}

.surface-side-sheet__sheet_docked {
    flex: 1 1 auto;
    min-inline-size: 0;
}

.surface-side-sheet__sheet h3,
:global(.surface-side-sheet__sheet h3) {
    margin-block: 0 8px;
    margin-inline: 0;
    @include m3-typography.title-medium;
}

.surface-side-sheet__sheet,
:global(.surface-side-sheet__sheet) {
    padding: 20px;
}

:global(.surface-side-sheet__sheet_modal) {
    padding: 24px;
}

:global(.surface-side-sheet__modal-header) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
}

:global(.surface-side-sheet__modal-close) {
    flex: 0 0 auto;
}

.surface-side-sheet__sheet p,
:global(.surface-side-sheet__sheet p) {
    margin-block: 0 8px;
    margin-inline: 0;
    @include m3-typography.body-medium;
}

.surface-side-sheet__sheet .surface-side-sheet__meta,
:global(.surface-side-sheet__sheet .surface-side-sheet__meta) {
    margin-block-start: 14px;
    @include m3-typography.label-small;
    letter-spacing: 0.04em;
    opacity: 0.76;
    text-transform: uppercase;
}
@media (max-width: 600px) {
    .surface-side-sheet__topbar-content p {
        display: none;
    }

    .surface-side-sheet__content-grid {
        grid-template-columns: 1fr;
    }

    .surface-side-sheet__layout {
        flex-wrap: wrap;
        overflow: auto;
    }

    .surface-side-sheet__content-grid,
    .surface-side-sheet__docked-host {
        flex: 0 0 100%;
    }

    .surface-side-sheet__docked-host {
        min-block-size: 280px;
        border-inline-start: 0;
        border-block-start: 1px solid var(--surface-border);
    }
}
</style>

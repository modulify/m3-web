import type { Meta, StoryObj } from '@storybook/vue3'

import { M3FabMenu } from '@/components/fab-menu'
import { M3Icon } from '@/components/icon'
import { M3MenuItem } from '@/components/menu'

import { localize } from '../i18n'

const messages = {
  'en-US': {
    label: 'Create content',
    close: 'Close menu',
    document: 'New document',
    folder: 'New folder',
    note: 'New note',
    board: 'New board',
    project: 'New project',
    template: 'From template',
  },
  'ru-RU': {
    label: 'Создать содержимое',
    close: 'Закрыть меню',
    document: 'Новый документ',
    folder: 'Новая папка',
    note: 'Новая заметка',
    board: 'Новая доска',
    project: 'Новый проект',
    template: 'По шаблону',
  },
}

const meta = {
  title: 'Components/M3FabMenu',
  component: M3FabMenu,
  argTypes: {
    variant: { control: 'select', options: ['primary', 'primary-container', 'secondary', 'secondary-container', 'tertiary', 'tertiary-container'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    placement: { control: 'select', options: ['top-end', 'bottom-start', 'bottom-end'] },
    layout: { control: 'select', options: ['web', 'compact'] },
    actions: { control: false },
    open: { control: false },
  },
  args: {
    variant: 'primary-container',
    size: 'sm',
    placement: 'top-end',
    menuLabel: 'Create content',
  },
  render: (args, { globals }) => ({
    components: { M3FabMenu, M3Icon, M3MenuItem },
    setup () {
      return { args, text: localize(globals.locale, messages) }
    },
    template: `
        <div class="p-8" style="min-height: 280px; display: flex; align-items: end">
            <M3FabMenu v-bind="args" :menu-label="text.label">
                <M3Icon name="add" />
                <template #menu="{ close }">
                    <M3MenuItem @click="close">{{ text.document }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.folder }}</M3MenuItem>
                </template>
            </M3FabMenu>
        </div>
    `,
  }),
  parameters: { layout: 'centered' },
} satisfies Meta<typeof M3FabMenu>

export default meta

type Story = StoryObj<typeof meta>

const renderCompact = (count: number, direction = 'ltr'): Story['render'] => (args, { globals }) => ({
  components: { M3FabMenu, M3Icon },
  setup () {
    const text = localize(globals.locale, messages)
    const actions = [
      { label: text.document, icon: 'note_add' },
      { label: text.folder, icon: 'create_new_folder' },
      { label: text.note, icon: 'edit_note' },
      { label: text.board, icon: 'dashboard' },
      { label: text.project, icon: 'work' },
      { label: text.template, icon: 'file_copy' },
    ].slice(0, count)

    return { actions, args, text }
  },
  template: `
      <div dir="${direction}" class="p-8" style="min-height: min(${count === 6 ? 520 : 320}px, calc(100vh - 32px)); display: flex; align-items: end">
          <M3FabMenu
              v-bind="args"
              :menu-label="text.label"
              :close-label="text.close"
              :actions="actions"
          >
              <M3Icon name="add" />
          </M3FabMenu>
      </div>
  `,
})

// noinspection JSUnusedGlobalSymbols Loaded by storybook
export const TwoActions: Story = {}

// noinspection JSUnusedGlobalSymbols Loaded by storybook
export const Open: Story = { args: { open: true } }

// noinspection JSUnusedGlobalSymbols Loaded by storybook
export const SixActions: Story = {
  render: (args, { globals }) => ({
    components: { M3FabMenu, M3Icon, M3MenuItem },
    setup () {
      return { args, text: localize(globals.locale, messages) }
    },
    template: `
        <div class="p-8" style="min-height: 400px; display: flex; align-items: end">
            <M3FabMenu v-bind="args" :menu-label="text.label">
                <M3Icon name="add" />
                <template #menu="{ close }">
                    <M3MenuItem @click="close">{{ text.document }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.folder }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.note }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.board }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.project }}</M3MenuItem>
                    <M3MenuItem @click="close">{{ text.template }}</M3MenuItem>
                </template>
            </M3FabMenu>
        </div>
    `,
  }),
}

// noinspection JSUnusedGlobalSymbols Loaded by storybook
export const BelowFab: Story = { args: { placement: 'bottom-start' } }

// noinspection JSUnusedGlobalSymbols Loaded by storybook
export const CompactTwoActions: Story = {
  args: { layout: 'compact' },
  render: renderCompact(2),
}

// noinspection JSUnusedGlobalSymbols Loaded by storybook
export const CompactOpen: Story = {
  args: { layout: 'compact', open: true },
  render: renderCompact(2),
}

// noinspection JSUnusedGlobalSymbols Loaded by storybook
export const CompactSixActions: Story = {
  args: { layout: 'compact' },
  render: renderCompact(6),
}

// noinspection JSUnusedGlobalSymbols Loaded by storybook
export const CompactLarge: Story = {
  args: { layout: 'compact', size: 'lg', open: true },
  render: renderCompact(6),
}

// noinspection JSUnusedGlobalSymbols Loaded by storybook
export const CompactRtl: Story = {
  args: { layout: 'compact', open: true },
  render: renderCompact(2, 'rtl'),
}

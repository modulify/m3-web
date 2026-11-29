import type { Meta, StoryObj } from '@storybook/react'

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
    menu: { control: false },
    actions: { control: false },
    open: { control: false },
    onToggle: { control: false },
  },
  args: {
    variant: 'primary-container',
    size: 'sm',
    placement: 'top-end',
    menuLabel: 'Create content',
    menu: null,
  },
  render: (args, { globals }) => {
    const text = localize(globals.locale, messages)
    const menu = ({ close }: { close: () => void }) => <>
      <M3MenuItem onClick={close}>{text.document}</M3MenuItem>
      <M3MenuItem onClick={close}>{text.folder}</M3MenuItem>
    </>
    const props = { ...args, menuLabel: text.label, menu }

    return <div className="p-8" style={{ minHeight: 280, display: 'flex', alignItems: 'end' }}>
      <M3FabMenu {...props}>
        <M3Icon name="add" />
      </M3FabMenu>
    </div>
  },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof M3FabMenu>

export default meta

type Story = StoryObj<typeof meta>

const renderCompact = (count: number, direction: 'ltr' | 'rtl' = 'ltr'): Story['render'] => function CompactStory (args, { globals }) {
  const text = localize(globals.locale, messages)
  const actions = [
    { label: text.document, icon: 'note_add' },
    { label: text.folder, icon: 'create_new_folder' },
    { label: text.note, icon: 'edit_note' },
    { label: text.board, icon: 'dashboard' },
    { label: text.project, icon: 'work' },
    { label: text.template, icon: 'file_copy' },
  ].slice(0, count)
  const props = { ...args, menuLabel: text.label, closeLabel: text.close, actions }

  const minHeight = `min(${count === 6 ? 520 : 320}px, calc(100vh - 32px))`

  return <div dir={direction} className="p-8" style={{ minHeight, display: 'flex', alignItems: 'end' }}>
    <M3FabMenu {...props}>
      <M3Icon name="add" />
    </M3FabMenu>
  </div>
}

// noinspection JSUnusedGlobalSymbols Loaded by storybook
export const TwoActions: Story = {}

// noinspection JSUnusedGlobalSymbols Loaded by storybook
export const Open: Story = { args: { open: true } }

// noinspection JSUnusedGlobalSymbols Loaded by storybook
export const SixActions: Story = {
  render: (args, { globals }) => {
    const text = localize(globals.locale, messages)
    const menu = ({ close }: { close: () => void }) => <>
      <M3MenuItem onClick={close}>{text.document}</M3MenuItem>
      <M3MenuItem onClick={close}>{text.folder}</M3MenuItem>
      <M3MenuItem onClick={close}>{text.note}</M3MenuItem>
      <M3MenuItem onClick={close}>{text.board}</M3MenuItem>
      <M3MenuItem onClick={close}>{text.project}</M3MenuItem>
      <M3MenuItem onClick={close}>{text.template}</M3MenuItem>
    </>
    const props = { ...args, menuLabel: text.label, menu }

    return <div className="p-8" style={{ minHeight: 400, display: 'flex', alignItems: 'end' }}>
      <M3FabMenu {...props}>
        <M3Icon name="add" />
      </M3FabMenu>
    </div>
  },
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

import type { Meta, StoryObj } from '@storybook/vue3'

import { expect, userEvent, within } from 'storybook/test'

import { M3Button } from '@/components/button'
import { M3Icon } from '@/components/icon'
import { vM3PlainTooltip } from '@/components/plain-tooltip'

import { localize } from '../i18n'

const meta = {
  title: 'Components/M3PlainTooltip',

  parameters: {
    layout: 'centered',
  },
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: (_args, { globals }) => ({
    components: {
      M3Button,
      M3Icon,
    },

    directives: {
      m3PlainTooltip: vM3PlainTooltip,
    },

    setup () {
      const text = localize(globals.locale, {
        'en-US': {
          trigger: 'Settings',
          tooltip: 'Change your preferences',
        },
        'ru-RU': {
          trigger: 'Настройки',
          tooltip: 'Изменить параметры',
        },
      })

      return { text }
    },

    template: `
        <M3Button
            v-m3-plain-tooltip="text.tooltip"
            :aria-label="text.trigger"
            appearance="tonal"
            width="medium"
        >
            <M3Icon name="settings" />
        </M3Button>
    `,
  }),
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByRole('button'))
    await expect(await within(document.body).findByRole('tooltip')).toHaveClass('m3-popper_shown')
  },
}

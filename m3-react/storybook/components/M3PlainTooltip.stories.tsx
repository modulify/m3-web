import type { M3ButtonExposed } from '@/components/button'
import type { Meta, StoryObj } from '@storybook/react'

import { expect, userEvent, within } from 'storybook/test'

import { useCallback, useState } from 'react'

import { M3Button } from '@/components/button'
import { M3Icon } from '@/components/icon'
import { M3PlainTooltip } from '@/components/plain-tooltip'

import { localize } from '../i18n'

const meta = {
  title: 'Components/M3PlainTooltip',
  component: M3PlainTooltip,
  args: {
    target: null,
    children: '',
  },

  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof M3PlainTooltip>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: (_args, { globals }) => {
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

    const Example = () => {
      const [target, setTarget] = useState<HTMLElement | null>(null)
      const attachTarget = useCallback((button: M3ButtonExposed | null) => {
        setTarget(button?.el ?? null)
      }, [])

      return (
        <>
          <M3Button
            ref={attachTarget}
            appearance="tonal"
            width="medium"
            aria-label={text.trigger}
          >
            <M3Icon name="settings" />
          </M3Button>
          <M3PlainTooltip target={target}>{text.tooltip}</M3PlainTooltip>
        </>
      )
    }

    return <Example />
  },
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByRole('button'))
    await expect(await within(document.body).findByRole('tooltip')).toHaveClass('m3-popper_shown')
  },
}

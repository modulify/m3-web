import type { M3SliderProps, M3SliderValue } from '@/components/slider'
import type { Meta, StoryObj } from '@storybook/react'

import { useEffect, useState } from 'react'

import { M3Icon } from '@/components/icon'
import { M3Slider } from '@/components/slider'

import { localize } from '../i18n'

const M3SliderStory = ({
  value: _value,
  style: _style,
  onUpdate: _onUpdate,
  ...args
}: M3SliderProps) => {
  const [value, setValue] = useState<M3SliderValue>(
    args.type === 'range' ? [25, 75] : args.type === 'centered' ? -25 : 50
  )

  useEffect(() => {
    setValue(args.type === 'range' ? [25, 75] : args.type === 'centered' ? -25 : 50)
  }, [args.type])

  return (
    <M3Slider
      value={value}
      style={args.orientation === 'vertical' ? { height: 240 } : { width: 320 }}
      {...args}
      onUpdate={(value) => setValue(value)}
    />
  )
}

const meta = {
  title: 'Components/M3Slider',

  component: M3Slider,

  argTypes: {
    type: { control: false },
    value: { control: false },
    step: { control: 'number' },
    onUpdate: { control: false },
  },

  args: {
    type: 'single',
    step: 0,
  },

  render: (args, { globals }) => {
    const text = localize(globals.locale, { 'en-US': { maximum: 'Maximum', minimum: 'Minimum' }, 'ru-RU': { maximum: 'Максимум', minimum: 'Минимум' } })
    const bindings = {
      ...args,
      ariaHandleMax: args.type === 'range' ? { label: text.maximum } : args.ariaHandleMax,
      ariaHandleMin: args.type === 'range' ? { label: text.minimum } : args.ariaHandleMin,
    }

    return <M3SliderStory {...bindings} />
  },

  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof M3Slider>

export default meta

type Story = StoryObj<typeof meta>

export const Single: Story = {
  args: {
    type: 'single',
    ariaHandle: {
      label: 'Value',
    },
  },
}

Single.render = (args, { globals }) => {
  const label = localize(globals.locale, { 'en-US': 'Value', 'ru-RU': 'Значение' })
  return <M3SliderStory {...{ ...args, ariaHandle: { label } }} />
}

export const Range: Story = {
  args: {
    type: 'range',
  },
}

export const Centered: Story = {
  args: {
    type: 'centered',
    min: -50,
    max: 50,
    ariaHandle: { label: 'Balance' },
  },
}

export const Vertical: Story = {
  args: {
    type: 'single',
    orientation: 'vertical',
    ariaHandle: { label: 'Level' },
  },
}

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 24 }}>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map(size => (
        <M3SliderStory
          key={size}
          {...{
            ...args,
            size,
            ariaHandle: { label: size },
          }}
        />
      ))}
    </div>
  ),
}

export const InsetIcon: Story = {
  render: (args) => (
    <M3SliderStory
      {...{
        ...args,
        size: 'md',
        insetIcon: <M3Icon name="volume_up" />,
        ariaHandle: { label: 'Volume' },
      }}
    />
  ),
}

export const ValueIndicator: Story = {
  args: {
    type: 'range',
    valueIndicator: true,
  },
}

export const WithoutStops: Story = {
  args: {
    stopIndicators: 'none',
    ariaHandle: { label: 'Volume' },
  },
}

export const DiscreteSingle: Story = {
  args: {
    type: 'single',
    step: 10,
    stopIndicators: 'all',
    ariaHandle: {
      label: 'Volume',
    },
  },
}

DiscreteSingle.render = (args, { globals }) => {
  const label = localize(globals.locale, { 'en-US': 'Volume', 'ru-RU': 'Громкость' })
  return <M3SliderStory {...{ ...args, ariaHandle: { label } }} />
}

export const DisabledRange: Story = {
  args: {
    type: 'range',
    disabled: true,
  },
}

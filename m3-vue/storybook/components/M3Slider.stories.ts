import type { Meta, StoryObj } from '@storybook/vue3'

import { computed, ref } from 'vue'

import { M3Icon } from '@/components/icon'
import { M3Slider } from '@/components/slider'

import { localize } from '../i18n'

type AriaOptions = {
  label?: string;
  labelledBy?: string;
}

type M3SliderStoryProps = {
  type?: 'single' | 'centered' | 'range';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  orientation?: 'horizontal' | 'vertical';
  valueIndicator?: boolean;
  stopIndicators?: 'all' | 'ends' | 'none';
  insetIcon?: boolean;
  value?: number | [number, number] | null;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  ariaHandle?: AriaOptions;
  ariaHandleMin?: AriaOptions;
  ariaHandleMax?: AriaOptions;
}

const messages = {
  'en-US': {
    maximum: 'Maximum',
    minimum: 'Minimum',
    value: 'Value',
    volume: 'Volume',
    balance: 'Balance',
    level: 'Level',
  },
  'ru-RU': {
    maximum: 'Максимум',
    minimum: 'Минимум',
    value: 'Значение',
    volume: 'Громкость',
    balance: 'Баланс',
    level: 'Уровень',
  },
}

const meta = {
  title: 'Components/M3Slider',

  component: M3Slider as unknown as NonNullable<Meta<M3SliderStoryProps>['component']>,

  argTypes: {
    type: { control: false },
    value: { control: false },
    step: { control: 'number' },
  },

  args: {
    type: 'single',
    step: 0,
  },

  render: (args: M3SliderStoryProps, { globals }) => ({
    name: 'M3SliderStory',

    components: {
      M3Icon,
      M3Slider,
    },

    setup () {
      const bindings = computed(() => {
        const { value: _, insetIcon: _icon, ...bindings } = args

        const text = localize(globals.locale, messages)

        const label = bindings.ariaHandle?.label
        const labels: Record<string, string> = {
          Balance: text.balance,
          Level: text.level,
          Value: text.value,
          Volume: text.volume,
        }

        return {
          ...bindings,
          ariaHandle: label ? { label: labels[label] ?? label } : bindings.ariaHandle,
          ariaHandleMax: bindings.type === 'range' ? { label: text.maximum } : bindings.ariaHandleMax,
          ariaHandleMin: bindings.type === 'range' ? { label: text.minimum } : bindings.ariaHandleMin,
        }
      })

      return {
        value: ref(bindings.value.type === 'range' ? [25, 75] : bindings.value.type === 'centered' ? -25 : 50),
        bindings,
        insetIcon: computed(() => args.insetIcon),
        style: computed(() => args.orientation === 'vertical' ? { height: '240px' } : { width: '320px' }),
      }
    },

    template: `
      <M3Slider
          v-model:value="value"
          v-bind="bindings"
          :style="style"
      >
          <template v-if="insetIcon" #icon><M3Icon name="volume_up" /></template>
      </M3Slider>
    `,
  }),

  parameters: {
    layout: 'centered',
  },
} satisfies Meta<M3SliderStoryProps>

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
  render: (args) => ({
    components: { M3Slider },

    setup () {
      return {
        args,
        sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
        values: ref([50, 50, 50, 50, 50]),
      }
    },

    template: `
      <div style="display: grid; gap: 24px;">
          <M3Slider
              v-for="(size, index) in sizes"
              :key="size"
              v-model:value="values[index]"
              v-bind="args"
              :size="size"
              :aria-handle="{ label: size }"
              style="width: 320px;"
          />
      </div>
    `,
  }),
}

export const InsetIcon: Story = {
  args: { size: 'md', insetIcon: true, ariaHandle: { label: 'Volume' } },
}

export const ValueIndicator: Story = {
  args: { type: 'range', valueIndicator: true },
}

export const WithoutStops: Story = {
  args: { stopIndicators: 'none', ariaHandle: { label: 'Volume' } },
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

export const DisabledRange: Story = {
  args: {
    type: 'range',
    disabled: true,
  },
}

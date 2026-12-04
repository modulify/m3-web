import type { Entry } from './types'

import { defineComponent, h, ref } from 'vue'

import render from '@/utils/render'

import { M3Popper } from '../popper'

import { useCollection } from './collection'

type Methods = ReturnType<typeof useCollection>

const M3PlainTooltipCollector = defineComponent({
  name: 'M3PlainTooltipCollector',

  setup (_, { expose }) {
    const collection = ref([] as [Element, Entry][])

    expose(useCollection(collection))

    return () => collection.value.map(([el, { id, content, options }]) => {
      return content ? h(M3Popper, {
        targetTriggers: ['hover', 'focus', 'hold'],
        delay: { hide: 1500 },
        placement: 'top',
        offsetMainAxis: 4,
        ...options,
        id,
        class: [options.class, 'm3-plain-tooltip'],
        role: 'tooltip',
        target: ref(el),
        'onUpdate:shown': (shown: boolean) => el.classList.toggle('m3-plain-tooltip-target_active', shown),
      }, {
        default: () => render(content),
      }) : undefined
    })
  },
})

export type M3PlainTooltipCollectorMethods = Methods

export default M3PlainTooltipCollector

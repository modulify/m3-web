import type { Entry } from '@/components/plain-tooltip/types'

import {
  createApp,
  defineComponent,
  h,
  nextTick,
  ref,
} from 'vue'

import { waitFor } from '@testing-library/vue'
import { withDirectives } from 'vue'

import M3PlainTooltipCollector from '@/components/plain-tooltip/M3PlainTooltipCollector'
import { useCollection } from '@/components/plain-tooltip/collection'
import { vM3PlainTooltip } from '@/components/plain-tooltip'

describe('m3-vue/plain-tooltip', () => {
  test('adds, updates, and releases a tooltip bound to an element', async () => {
    const definition = ref({
      content: 'First hint',
      shown: true,
      disabled: false,
    })
    const mountPoint = document.createElement('div')
    document.body.append(mountPoint)

    const app = createApp(defineComponent({
      setup () {
        return () => withDirectives(
          h('button', { type: 'button' }, 'Target'),
          [[vM3PlainTooltip, definition.value]]
        )
      },
    }))

    app.mount(mountPoint)

    try {
      const target = mountPoint.querySelector('button')!

      expect(target.classList.contains('m3-plain-tooltip-target')).toBe(true)
      expect(target.classList.contains('m3-plain-tooltip-target_active')).toBe(true)

      await waitFor(() => {
        expect(document.querySelector('.m3-plain-tooltip')?.textContent).toBe('First hint')
      })

      definition.value = {
        content: 'Updated hint',
        shown: true,
        disabled: false,
      }
      await nextTick()

      await waitFor(() => {
        expect(document.querySelector('.m3-plain-tooltip')?.textContent).toBe('Updated hint')
      })

      definition.value = {
        content: 'Updated hint',
        shown: false,
        disabled: false,
      }
      await nextTick()

      await waitFor(() => {
        expect(target.classList.contains('m3-plain-tooltip-target_active')).toBe(false)
      })

      definition.value = {
        content: '',
        shown: true,
        disabled: true,
      }
      await nextTick()

      expect(target.classList.contains('m3-plain-tooltip-target')).toBe(false)
      expect(target.classList.contains('m3-plain-tooltip-target_active')).toBe(false)
    } finally {
      app.unmount()
      mountPoint.remove()
    }
  })

  test('accepts a text binding and links the target to the tooltip', async () => {
    const mountPoint = document.createElement('div')
    document.body.append(mountPoint)
    const app = createApp(defineComponent({
      setup () {
        return () => withDirectives(
          h('button', {
            type: 'button',
            'aria-describedby': 'existing-hint',
          }, 'Target'),
          [[vM3PlainTooltip, 'Settings']]
        )
      },
    }))

    app.mount(mountPoint)

    try {
      const target = mountPoint.querySelector('button')!
      await nextTick()
      expect(target.classList.contains('m3-plain-tooltip-target')).toBe(true)
      expect(target.getAttribute('aria-describedby')).toMatch(/^existing-hint m3-plain-tooltip-/)
    } finally {
      const target = mountPoint.querySelector('button')!
      app.unmount()
      expect(target.getAttribute('aria-describedby')).toBe('existing-hint')
      mountPoint.remove()
    }
  })

  test('shows a tooltip on keyboard focus', async () => {
    const mountPoint = document.createElement('div')
    document.body.append(mountPoint)
    const app = createApp(defineComponent({
      setup () {
        return () => withDirectives(
          h('button', { type: 'button' }, 'Target'),
          [[vM3PlainTooltip, { content: 'Settings', overflow: [] }]]
        )
      },
    }))

    app.mount(mountPoint)

    try {
      const target = mountPoint.querySelector('button')!
      await nextTick()
      target.focus()

      await waitFor(() => {
        const tooltip = document.querySelector<HTMLElement>('.m3-plain-tooltip')

        expect(tooltip?.classList.contains('m3-popper_shown')).toBe(true)
        expect(tooltip?.textContent).toBe('Settings')
        expect(target.getAttribute('aria-describedby')).toBe(tooltip?.id)
      })
    } finally {
      app.unmount()
      mountPoint.remove()
    }
  })

  test('ignores stale collection updates and releases', () => {
    const collection = ref([] as [Element, Entry][])
    const methods = useCollection(collection)
    const target = document.createElement('button')
    target.setAttribute('aria-describedby', 'existing-hint')

    methods.update([target, { content: 'Stale hint' }])
    methods.release(target)
    expect(target.getAttribute('aria-describedby')).toBe('existing-hint')

    methods.add([target, { content: 'Current hint', shown: false }])
    methods.update([target, { content: 'Current hint' }])
    methods.update([target, { content: 'Current hint', shown: true }])

    expect(collection.value[0][1].options.shown).toBe(true)
    methods.release(target)
    expect(target.getAttribute('aria-describedby')).toBe('existing-hint')
  })

  test('does not render a collection entry without content', async () => {
    const mountPoint = document.createElement('div')
    document.body.append(mountPoint)

    const app = createApp(M3PlainTooltipCollector)
    const collection = app.mount(mountPoint) as unknown as ReturnType<typeof useCollection>
    const target = document.createElement('button')

    try {
      collection.add([target, { content: null }])
      await nextTick()

      expect(mountPoint.querySelector('.m3-plain-tooltip')).toBeNull()
    } finally {
      collection.release(target)
      app.unmount()
      mountPoint.remove()
    }
  })
})

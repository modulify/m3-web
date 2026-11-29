import type { ElementReference, Interactable } from '@modulify/m3-foundation/types/dom'

import { defineComponent } from 'vue'
import { fireEvent } from '@testing-library/vue'
import { h } from 'vue'
import { ref } from 'vue'
import { render, screen, waitFor } from '@testing-library/vue'

import { M3FabMenu } from '@/components/fab-menu'
import { M3MenuItem } from '@/components/menu'

vi.mock('@modulify/m3-foundation/lib/popper/floating', () => ({
  computePosition: vi.fn(async () => ({ placement: 'top-end', side: 'top' })),
}))

describe('m3-vue/fab-menu', () => {
  test('opens a menu from its FAB and closes after choosing an action', async () => {
    const onToggle = vi.fn()

    render(M3FabMenu, {
      props: { id: 'create-menu', menuLabel: 'Create content', onToggle },
      slots: {
        menu: ({ close }: { close: () => void }) => [
          h(M3MenuItem, { onClick: close }, () => 'New document'),
          h(M3MenuItem, { onClick: close }, () => 'New folder'),
        ],
      },
    })

    const trigger = screen.getByRole('button', { name: 'Create content' })
    expect(trigger.id).toBe('create-menu')
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu')
    expect(trigger.getAttribute('aria-controls')).toBe('create-menu-menu')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')

    await fireEvent.click(trigger)
    await waitFor(() => expect(onToggle).toHaveBeenCalledWith(true))
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(document.getElementById('create-menu-menu')?.getAttribute('role')).toBe('menu')

    await fireEvent.click(screen.getByText('New document'))
    await waitFor(() => expect(trigger.getAttribute('aria-expanded')).toBe('false'))
  })

  test('treats changed open as a command while preserving internal interaction', async () => {
    const view = render(M3FabMenu, {
      props: { menuLabel: 'Create content', open: true },
      slots: { menu: () => h(M3MenuItem, {}, () => 'New document') },
    })
    const trigger = screen.getByRole('button', { name: 'Create content' })

    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    await waitFor(() => expect(document.getElementById(trigger.getAttribute('aria-controls')!)?.classList.contains('m3-popper_shown')).toBe(true))
    await fireEvent.click(trigger)
    await waitFor(() => expect(trigger.getAttribute('aria-expanded')).toBe('false'))

    await view.rerender({ open: true })
    expect(trigger.getAttribute('aria-expanded')).toBe('false')

    await view.rerender({ open: false })
    await view.rerender({ open: true })
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
  })

  test('does not expose its menu while disabled', async () => {
    const onToggle = vi.fn()

    render(M3FabMenu, {
      props: { menuLabel: 'Create content', disabled: true, onToggle },
      slots: { menu: () => h(M3MenuItem, {}, () => 'New document') },
    })
    const trigger = screen.getByRole('button', { name: 'Create content' })

    await fireEvent.click(trigger)
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(onToggle).not.toHaveBeenCalled()
  })

  test('opens compact actions from the FAB and focuses the close button', async () => {
    const onSelect = vi.fn()
    const actions = [
      { label: 'New document', icon: 'description', onSelect },
      { label: 'New folder', icon: 'folder' },
    ]

    render(M3FabMenu, {
      props: { id: 'compact-menu', layout: 'compact', menuLabel: 'Create content', closeLabel: 'Close actions', actions },
    })

    const trigger = screen.getByRole('button', { name: 'Create content' })
    await fireEvent.click(trigger)

    const close = await screen.findByRole('button', { name: 'Close actions' })
    const group = screen.getByRole('group', { name: 'Create content' })
    await waitFor(() => expect(document.activeElement).toBe(close))
    expect(group.querySelectorAll('button')).toHaveLength(3)
    expect(group.querySelectorAll('button')[0]).toBe(close)
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(close.classList.contains('m3-fab-button')).toBe(true)

    await fireEvent.click(screen.getByRole('button', { name: 'New document' }))
    expect(onSelect).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(trigger.getAttribute('aria-expanded')).toBe('false'))
  })

  test('keeps compact actions disabled and returns focus after Escape', async () => {
    const onSelect = vi.fn()
    const actions = [
      { label: 'New document', disabled: true, onSelect },
      { label: 'New folder' },
    ]

    render(M3FabMenu, {
      props: { id: 'compact-menu', layout: 'compact', size: 'lg', menuLabel: 'Create content', actions, open: true },
    })
    const trigger = document.getElementById('compact-menu') as HTMLButtonElement
    const close = await screen.findByRole('button', { name: 'Close menu' })
    const group = screen.getByRole('group', { name: 'Create content' })

    await waitFor(() => expect(document.activeElement).toBe(close))
    expect(screen.getByRole('button', { name: 'New document' }).hasAttribute('disabled')).toBe(true)
    expect(close.classList.contains('m3-fab-menu__close')).toBe(true)

    await fireEvent.click(screen.getByRole('button', { name: 'New document' }))
    expect(onSelect).not.toHaveBeenCalled()
    expect(trigger.getAttribute('aria-expanded')).toBe('true')

    await fireEvent.keyDown(group, { key: 'Tab' })
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    await fireEvent.keyDown(group, { key: 'Escape' })
    await waitFor(() => expect(trigger.getAttribute('aria-expanded')).toBe('false'))
    await waitFor(() => expect(document.activeElement).toBe(trigger))
  })

  test('supports secondary and tertiary compact menus in RTL', async () => {
    const actions = [{ label: 'New document' }]
    const view = render(M3FabMenu, {
      props: {
        layout: 'compact',
        menuLabel: 'Create content',
        actions,
        variant: 'secondary-container',
        style: { direction: 'rtl' },
        open: true,
      },
    })
    const group = await screen.findByRole('group', { name: 'Create content' })

    await waitFor(() => expect(group.style.direction).toBe('rtl'))
    expect(group.classList.contains('m3-fab-menu_secondary')).toBe(true)
    expect(screen.getByRole('button', { name: 'Close menu' }).classList.contains('m3-fab-button_secondary')).toBe(true)

    await view.rerender({ variant: 'tertiary-container' })

    await waitFor(() => expect(group.classList.contains('m3-fab-menu_tertiary')).toBe(true))
    expect(screen.getByRole('button', { name: 'Close menu' }).classList.contains('m3-fab-button_tertiary')).toBe(true)
  })

  test('exposes the FAB controls while mounted and safely after unmount', async () => {
    const control = ref<(ElementReference & Interactable) | null>(null)
    const Harness = defineComponent({
      setup: () => () => h(M3FabMenu, { ref: control, menuLabel: 'Create content' }),
    })
    const view = render(Harness)
    const trigger = screen.getByRole('button', { name: 'Create content' })
    const api = control.value!

    expect(api.el).toBe(trigger)
    api.focus()
    expect(document.activeElement).toBe(trigger)
    api.blur()
    expect(document.activeElement).not.toBe(trigger)
    api.click()
    await waitFor(() => expect(trigger.getAttribute('aria-expanded')).toBe('true'))

    view.unmount()
    expect(api.el).toBeNull()
    expect(() => {
      api.click()
      api.focus()
      api.blur()
    }).not.toThrow()
  })
})

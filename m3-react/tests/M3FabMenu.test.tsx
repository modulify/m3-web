import type { M3FabButtonExposed } from '@/components/fab-button'

import { act } from '@testing-library/react'
import { createRef } from 'react'
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'

import { M3FabMenu } from '@/components/fab-menu'
import { M3MenuItem } from '@/components/menu'

vi.mock('@modulify/m3-foundation/lib/popper/floating', () => ({
  computePosition: vi.fn(async () => ({ placement: 'top-end', side: 'top' })),
}))

describe('m3-react/fab-menu', () => {
  test('opens a menu from its FAB and closes after choosing an action', async () => {
    const onToggle = vi.fn()

    render(
      <M3FabMenu
        id="create-menu"
        menuLabel="Create content"
        menu={({ close }) => <>
          <M3MenuItem onClick={close}>New document</M3MenuItem>
          <M3MenuItem onClick={close}>New folder</M3MenuItem>
        </>}
        onToggle={onToggle}
      />
    )

    const trigger = screen.getByRole('button', { name: 'Create content' })
    expect(trigger.id).toBe('create-menu')
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu')
    expect(trigger.getAttribute('aria-controls')).toBe('create-menu-menu')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')

    fireEvent.click(trigger)
    await waitFor(() => expect(onToggle).toHaveBeenCalledWith(true))
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(document.getElementById('create-menu-menu')?.getAttribute('role')).toBe('menu')

    fireEvent.click(screen.getByText('New document'))
    await waitFor(() => expect(trigger.getAttribute('aria-expanded')).toBe('false'))
  })

  test('treats changed open as a command while preserving internal interaction', async () => {
    const menu = <M3MenuItem>New document</M3MenuItem>
    const { rerender } = render(<M3FabMenu menuLabel="Create content" menu={menu} open />)
    const trigger = screen.getByRole('button', { name: 'Create content' })

    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    await waitFor(() => expect(document.getElementById(trigger.getAttribute('aria-controls')!)?.classList.contains('m3-popper_shown')).toBe(true))
    fireEvent.click(trigger)
    await waitFor(() => expect(trigger.getAttribute('aria-expanded')).toBe('false'))

    rerender(<M3FabMenu menuLabel="Create content" menu={menu} open />)
    expect(trigger.getAttribute('aria-expanded')).toBe('false')

    rerender(<M3FabMenu menuLabel="Create content" menu={menu} open={false} />)
    rerender(<M3FabMenu menuLabel="Create content" menu={menu} open />)
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
  })

  test('does not expose its menu while disabled', async () => {
    const onToggle = vi.fn()

    render(<M3FabMenu menuLabel="Create content" menu={<M3MenuItem>New document</M3MenuItem>} disabled onToggle={onToggle} />)
    const trigger = screen.getByRole('button', { name: 'Create content' })

    fireEvent.click(trigger)
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(onToggle).not.toHaveBeenCalled()
  })

  test('opens compact actions from the FAB and focuses the close button', async () => {
    const onSelect = vi.fn()
    const actions = [
      { label: 'New document', icon: 'description', onSelect },
      { label: 'New folder', icon: 'folder' },
    ]

    render(<M3FabMenu id="compact-menu" layout="compact" menuLabel="Create content" closeLabel="Close actions" actions={actions} />)

    const trigger = screen.getByRole('button', { name: 'Create content' })
    fireEvent.click(trigger)

    const close = await screen.findByRole('button', { name: 'Close actions' })
    const group = screen.getByRole('group', { name: 'Create content' })
    await waitFor(() => expect(document.activeElement).toBe(close))
    expect(group.querySelectorAll('button')).toHaveLength(3)
    expect(group.querySelectorAll('button')[0]).toBe(close)
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(close.classList.contains('m3-fab-button')).toBe(true)

    fireEvent.click(screen.getByRole('button', { name: 'New document' }))
    expect(onSelect).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(trigger.getAttribute('aria-expanded')).toBe('false'))
  })

  test('keeps compact actions disabled and returns focus after Escape', async () => {
    const onSelect = vi.fn()
    const actions = [
      { label: 'New document', disabled: true, onSelect },
      { label: 'New folder' },
    ]

    render(<M3FabMenu id="compact-menu" layout="compact" size="lg" menuLabel="Create content" actions={actions} open />)
    const trigger = document.getElementById('compact-menu') as HTMLButtonElement
    const close = await screen.findByRole('button', { name: 'Close menu' })
    const group = screen.getByRole('group', { name: 'Create content' })

    await waitFor(() => expect(document.activeElement).toBe(close))
    expect(screen.getByRole('button', { name: 'New document' }).hasAttribute('disabled')).toBe(true)
    expect(close.classList.contains('m3-fab-menu__close')).toBe(true)

    fireEvent.click(screen.getByRole('button', { name: 'New document' }))
    expect(onSelect).not.toHaveBeenCalled()
    expect(trigger.getAttribute('aria-expanded')).toBe('true')

    fireEvent.keyDown(group, { key: 'Tab' })
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    fireEvent.keyDown(group, { key: 'Escape' })
    await waitFor(() => expect(trigger.getAttribute('aria-expanded')).toBe('false'))
    await waitFor(() => expect(document.activeElement).toBe(trigger))
  })

  test('supports secondary and tertiary compact menus in RTL', async () => {
    const actions = [{ label: 'New document' }]
    const view = render(
      <M3FabMenu
        layout="compact"
        menuLabel="Create content"
        actions={actions}
        variant="secondary-container"
        style={{ direction: 'rtl' }}
        open
      />
    )
    const group = await screen.findByRole('group', { name: 'Create content' })

    await waitFor(() => expect(group.style.direction).toBe('rtl'))
    expect(group.classList.contains('m3-fab-menu_secondary')).toBe(true)
    expect(screen.getByRole('button', { name: 'Close menu' }).classList.contains('m3-fab-button_secondary')).toBe(true)

    view.rerender(
      <M3FabMenu
        layout="compact"
        menuLabel="Create content"
        actions={actions}
        variant="tertiary-container"
        style={{ direction: 'rtl' }}
        open
      />
    )

    await waitFor(() => expect(group.classList.contains('m3-fab-menu_tertiary')).toBe(true))
    expect(screen.getByRole('button', { name: 'Close menu' }).classList.contains('m3-fab-button_tertiary')).toBe(true)
  })

  test('exposes the FAB controls while mounted and safely after unmount', async () => {
    const control = createRef<M3FabButtonExposed>()
    const view = render(<M3FabMenu ref={control} menuLabel="Create content" />)
    const trigger = screen.getByRole('button', { name: 'Create content' })
    const api = control.current!

    expect(api.el).toBe(trigger)
    api.focus()
    expect(document.activeElement).toBe(trigger)
    api.blur()
    expect(document.activeElement).not.toBe(trigger)
    act(() => api.click())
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

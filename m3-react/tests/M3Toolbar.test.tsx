import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'

import { M3Toolbar } from '@/components/toolbar'

const actions = [
  { id: 'bold', label: 'Bold', icon: 'format_bold', onClick: vi.fn() },
  { id: 'italic', label: 'Italic', icon: 'format_italic', onClick: vi.fn() },
  { id: 'underline', label: 'Underline', icon: 'format_underlined', onClick: vi.fn() },
  { id: 'link', label: 'Link', icon: 'link', onClick: vi.fn() },
  { id: 'image', label: 'Image', icon: 'image', onClick: vi.fn() },
]

describe('m3-react/toolbar', () => {
  test('renders docked and vertical floating variants with accessible actions', () => {
    const { rerender, container } = render(<M3Toolbar label="Editing" actions={actions}>
      <M3Toolbar.Fab><button type="button">Add</button></M3Toolbar.Fab>
    </M3Toolbar>)
    expect(screen.getByRole('toolbar', { name: 'Editing' }).getAttribute('aria-orientation')).toBe('horizontal')
    expect(screen.getByRole('button', { name: 'Bold' })).not.toBeNull()
    expect(container.querySelector('.m3-toolbar_docked')).not.toBeNull()
    expect(container.querySelector('.m3-toolbar__fab')).toBeNull()

    rerender(<M3Toolbar label="Editing" variant="floating" orientation="vertical" color="vibrant" side="start" actions={actions}>
      <M3Toolbar.Fab><button type="button">Add</button></M3Toolbar.Fab>
    </M3Toolbar>)
    const toolbar = screen.getByRole('toolbar', { name: 'Editing' })
    expect(toolbar.getAttribute('aria-orientation')).toBe('vertical')
    expect(toolbar.classList.contains('m3-toolbar_side-start')).toBe(true)
    expect(toolbar.classList.contains('m3-toolbar_vibrant')).toBe(true)
    expect(container.querySelector('.m3-toolbar__fab')).not.toBeNull()
  })

  test('uses button toggle state and icon fill for selectable actions', () => {
    const selectable = [
      { ...actions[0], selected: true },
      { ...actions[1], selected: false },
      actions[2],
    ]
    const view = render(<M3Toolbar label="Editing" actions={selectable} />)
    const bold = screen.getByRole('button', { name: 'Bold' })
    const italic = screen.getByRole('button', { name: 'Italic' })
    const underline = screen.getByRole('button', { name: 'Underline' })

    expect(bold.classList.contains('m3-button_toggleable')).toBe(true)
    expect(bold.classList.contains('m3-button_selected')).toBe(true)
    expect(bold.querySelector('.m3-icon_filled')).not.toBeNull()
    expect(italic.classList.contains('m3-button_toggleable')).toBe(true)
    expect(italic.querySelector('.m3-icon_outlined')).not.toBeNull()
    expect(underline.classList.contains('m3-button_toggleable')).toBe(false)
    expect(underline.querySelector('.m3-icon_filled')).not.toBeNull()

    view.rerender(<M3Toolbar label="Editing" actions={[{ ...selectable[0], selected: false }, { ...selectable[1], selected: true }]} />)
    expect(bold.querySelector('.m3-icon_outlined')).not.toBeNull()
    expect(italic.querySelector('.m3-icon_filled')).not.toBeNull()
  })

  test('links an action to its plain tooltip', async () => {
    const view = render(<M3Toolbar label="Editing" actions={actions.slice(0, 1)} />)
    const action = screen.getByRole('button', { name: 'Bold' })

    fireEvent.focus(action)
    await waitFor(() => {
      const tooltip = document.querySelector<HTMLElement>('.m3-plain-tooltip')
      expect(tooltip?.textContent).toBe('Bold')
      expect(action.getAttribute('aria-describedby')).toBe(tooltip?.id)
    })

    view.unmount()
  })

  test('moves focus along the toolbar without stealing input arrows', () => {
    render(<M3Toolbar label="Editing" actions={actions.slice(0, 2)}><input aria-label="Find" /></M3Toolbar>)
    const bold = screen.getByRole('button', { name: 'Bold' })
    bold.focus()
    fireEvent.keyDown(bold, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Italic' }))

    const input = screen.getByRole('textbox', { name: 'Find' })
    input.focus()
    fireEvent.keyDown(input, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(input)
  })

  test('supports Home, End, vertical arrows, and RTL navigation among enabled actions', () => {
    const onKeyDown = vi.fn()
    const { rerender } = render(
      <M3Toolbar
        label="Editing"
        variant="floating"
        orientation="vertical"
        actions={[actions[0], { ...actions[1], disabled: true }, actions[2]]}
        onKeyDown={onKeyDown}
      />
    )
    const bold = screen.getByRole('button', { name: 'Bold' })
    const underline = screen.getByRole('button', { name: 'Underline' })
    bold.focus()
    fireEvent.keyDown(bold, { key: 'ArrowDown' })
    expect(document.activeElement).toBe(underline)
    fireEvent.keyDown(underline, { key: 'Home' })
    expect(document.activeElement).toBe(bold)
    fireEvent.keyDown(bold, { key: 'ArrowUp' })
    expect(document.activeElement).toBe(underline)
    fireEvent.keyDown(underline, { key: 'End' })
    expect(document.activeElement).toBe(underline)
    expect(onKeyDown).toHaveBeenCalledTimes(4)

    rerender(<M3Toolbar label="Editing" dir="rtl" actions={actions.slice(0, 2)} />)
    bold.focus()
    fireEvent.keyDown(bold, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Italic' }))
  })

  test('ignores unrelated keys and does not move focus from outside the toolbar', () => {
    const onKeyDown = vi.fn()
    render(<M3Toolbar label="Editing" actions={[{ ...actions[0], selected: true }, actions[1]]} onKeyDown={onKeyDown} />)
    const bold = screen.getByRole('button', { name: 'Bold' })

    expect(bold.getAttribute('aria-pressed')).toBe('true')
    bold.focus()
    fireEvent.keyDown(bold, { key: 'Escape' })
    expect(document.activeElement).toBe(bold)

    bold.blur()
    fireEvent.keyDown(screen.getByRole('toolbar', { name: 'Editing' }), { key: 'ArrowRight' })
    expect(document.activeElement).not.toBe(screen.getByRole('button', { name: 'Italic' }))
    expect(onKeyDown).toHaveBeenCalledTimes(2)
  })

  test('moves excess actions into an accessible menu at a narrow width', async () => {
    const width = window.innerWidth
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 200 })
    try {
      render(<M3Toolbar label="Editing" actions={actions} overflowLabel="More editing actions" />)
      expect(screen.getByRole('button', { name: 'Bold' })).not.toBeNull()
      expect(screen.queryByRole('button', { name: 'Underline' })).toBeNull()
      fireEvent.click(screen.getByRole('button', { name: 'More editing actions' }))
      const item = await screen.findByText('Underline')
      fireEvent.click(item)
      expect(actions[2].onClick).toHaveBeenCalledOnce()
    } finally {
      Object.defineProperty(window, 'innerWidth', { configurable: true, value: width })
    }
  })

  test('hides or collapses on forward scroll and restores on reverse scroll', async () => {
    const scroller = document.createElement('div')
    const view = render(<M3Toolbar label="Editing" variant="floating" scroll="collapse" scrollTarget={scroller} actions={actions}>
      <M3Toolbar.Fab><button type="button">Add</button></M3Toolbar.Fab>
    </M3Toolbar>)
    const toolbar = screen.getByRole('toolbar', { name: 'Editing' })

    scroller.scrollTop = 40
    fireEvent.scroll(scroller)
    await waitFor(() => expect(toolbar.classList.contains('m3-toolbar_collapsed')).toBe(true))
    expect(screen.getByRole('button', { name: 'Add' })).not.toBeNull()

    scroller.scrollTop = 20
    fireEvent.scroll(scroller)
    await waitFor(() => expect(toolbar.classList.contains('m3-toolbar_collapsed')).toBe(false))
    view.rerender(<M3Toolbar label="Editing" scroll="hide" scrollTarget={scroller} />)
    scroller.scrollTop = 60
    fireEvent.scroll(scroller)
    await waitFor(() => expect(toolbar.classList.contains('m3-toolbar_hidden')).toBe(true))
  })

  test('keeps a focused action visible while the page scrolls', () => {
    const scroller = document.createElement('div')
    render(<M3Toolbar label="Editing" variant="floating" scroll="collapse" scrollTarget={scroller} actions={actions.slice(0, 2)}>
      <M3Toolbar.Fab><button type="button">Add</button></M3Toolbar.Fab>
    </M3Toolbar>)
    const toolbar = screen.getByRole('toolbar', { name: 'Editing' })
    screen.getByRole('button', { name: 'Bold' }).focus()
    scroller.scrollTop = 60
    fireEvent.scroll(scroller)
    expect(toolbar.classList.contains('m3-toolbar_collapsed')).toBe(false)
  })

  test('measures available width from its parent and reserves space for custom content', () => {
    const view = render(<M3Toolbar label="Editing" variant="floating" actions={actions}><span>Formatting</span></M3Toolbar>)
    Object.defineProperty(view.container, 'clientWidth', { configurable: true, value: 240 })
    const custom = view.container.querySelector('.m3-toolbar__custom') as HTMLElement
    Object.defineProperty(custom, 'scrollWidth', { configurable: true, value: 120 })
    view.rerender(<M3Toolbar label="Editing" variant="floating" actions={[...actions]}><span>Formatting</span></M3Toolbar>)

    expect(screen.getByRole('button', { name: 'More actions' })).not.toBeNull()
    expect(screen.getByText('Formatting')).not.toBeNull()
    expect(screen.queryByRole('button', { name: 'Image' })).toBeNull()
  })
})

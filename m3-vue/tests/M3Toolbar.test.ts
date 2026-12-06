import { fireEvent } from '@testing-library/vue'
import { h, nextTick } from 'vue'
import { render, screen, waitFor } from '@testing-library/vue'

import { M3Toolbar } from '@/components/toolbar'

const actions = [
  { id: 'bold', label: 'Bold', icon: 'format_bold', onClick: vi.fn() },
  { id: 'italic', label: 'Italic', icon: 'format_italic', onClick: vi.fn() },
  { id: 'underline', label: 'Underline', icon: 'format_underlined', onClick: vi.fn() },
  { id: 'link', label: 'Link', icon: 'link', onClick: vi.fn() },
  { id: 'image', label: 'Image', icon: 'image', onClick: vi.fn() },
]

describe('m3-vue/toolbar', () => {
  test('renders docked and vertical floating variants with accessible actions', async () => {
    const view = render(M3Toolbar, { props: { label: 'Editing', actions }, slots: { fab: () => h('button', 'Add') } })
    expect(screen.getByRole('toolbar', { name: 'Editing' }).getAttribute('aria-orientation')).toBe('horizontal')
    expect(screen.getByRole('button', { name: 'Bold' })).not.toBeNull()
    expect(view.container.querySelector('.m3-toolbar_docked')).not.toBeNull()
    expect(view.container.querySelector('.m3-toolbar__fab')).toBeNull()

    await view.rerender({ label: 'Editing', variant: 'floating', orientation: 'vertical', color: 'vibrant', side: 'start', actions })
    const toolbar = screen.getByRole('toolbar', { name: 'Editing' })
    expect(toolbar.getAttribute('aria-orientation')).toBe('vertical')
    expect(toolbar.classList.contains('m3-toolbar_side-start')).toBe(true)
    expect(toolbar.classList.contains('m3-toolbar_vibrant')).toBe(true)
    expect(view.container.querySelector('.m3-toolbar__fab')).not.toBeNull()
  })

  test('uses button toggle state and icon fill for selectable actions', async () => {
    const selectable = [
      { ...actions[0], selected: true },
      { ...actions[1], selected: false },
      actions[2],
    ]
    const view = render(M3Toolbar, { props: { label: 'Editing', actions: selectable } })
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

    await view.rerender({ label: 'Editing', actions: [{ ...selectable[0], selected: false }, { ...selectable[1], selected: true }] })
    expect(bold.querySelector('.m3-icon_outlined')).not.toBeNull()
    expect(italic.querySelector('.m3-icon_filled')).not.toBeNull()
  })

  test('links an action to its plain tooltip', async () => {
    const view = render(M3Toolbar, { props: { label: 'Editing', actions: actions.slice(0, 1) } })
    const action = screen.getByRole('button', { name: 'Bold' })

    await nextTick()
    action.focus()
    await waitFor(() => {
      const tooltip = document.querySelector<HTMLElement>('.m3-plain-tooltip')
      expect(tooltip?.textContent).toBe('Bold')
      expect(action.getAttribute('aria-describedby')).toBe(tooltip?.id)
    })

    view.unmount()
  })

  test('moves focus along the toolbar without stealing input arrows', async () => {
    render(M3Toolbar, { props: { label: 'Editing', actions: actions.slice(0, 2) }, slots: { default: () => h('input', { 'aria-label': 'Find' }) } })
    const bold = screen.getByRole('button', { name: 'Bold' })
    bold.focus()
    await fireEvent.keyDown(bold, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Italic' }))

    const input = screen.getByRole('textbox', { name: 'Find' })
    input.focus()
    await fireEvent.keyDown(input, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(input)
  })

  test('supports Home, End, vertical arrows, and RTL navigation among enabled actions', async () => {
    const view = render(M3Toolbar, {
      props: {
        label: 'Editing',
        variant: 'floating',
        orientation: 'vertical',
        actions: [actions[0], { ...actions[1], disabled: true }, actions[2]],
      },
    })

    const bold = screen.getByRole('button', { name: 'Bold' })
    const underline = screen.getByRole('button', { name: 'Underline' })
    bold.focus()

    await fireEvent.keyDown(bold, { key: 'ArrowDown' })
    expect(document.activeElement).toBe(underline)

    await fireEvent.keyDown(underline, { key: 'Home' })
    expect(document.activeElement).toBe(bold)

    await fireEvent.keyDown(bold, { key: 'ArrowUp' })
    expect(document.activeElement).toBe(underline)

    await fireEvent.keyDown(underline, { key: 'End' })
    expect(document.activeElement).toBe(underline)

    await view.rerender({
      label: 'Editing',
      variant: 'docked',
      orientation: 'horizontal',
      actions: actions.slice(0, 2),
      dir: 'rtl',
    })

    bold.focus()
    await fireEvent.keyDown(bold, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Italic' }))
  })

  test('ignores unrelated keys and does not move focus from outside the toolbar', async () => {
    render(M3Toolbar, {
      props: {
        label: 'Editing',
        actions: [{ ...actions[0], selected: true }, actions[1]],
      },
    })

    const bold = screen.getByRole('button', { name: 'Bold' })
    expect(bold.getAttribute('aria-pressed')).toBe('true')

    bold.focus()
    await fireEvent.keyDown(bold, { key: 'Escape' })
    expect(document.activeElement).toBe(bold)

    bold.blur()
    await fireEvent.keyDown(screen.getByRole('toolbar', { name: 'Editing' }), { key: 'ArrowRight' })
    expect(document.activeElement).not.toBe(screen.getByRole('button', { name: 'Italic' }))
  })

  test('moves excess actions into an accessible menu at a narrow width', async () => {
    const width = window.innerWidth
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 200 })
    try {
      render(M3Toolbar, { props: { label: 'Editing', actions, overflowLabel: 'More editing actions' } })
      await nextTick()
      expect(screen.getByRole('button', { name: 'Bold' })).not.toBeNull()
      expect(screen.queryByRole('button', { name: 'Underline' })).toBeNull()
      await fireEvent.click(screen.getByRole('button', { name: 'More editing actions' }))
      const item = await screen.findByText('Underline')
      await fireEvent.click(item)
      expect(actions[2].onClick).toHaveBeenCalledOnce()
    } finally {
      Object.defineProperty(window, 'innerWidth', { configurable: true, value: width })
    }
  })

  test('hides or collapses on forward scroll and restores on reverse scroll', async () => {
    const scroller = document.createElement('div')
    const view = render(M3Toolbar, {
      props: { label: 'Editing', variant: 'floating', scroll: 'collapse', scrollTarget: scroller, actions },
      slots: { fab: () => h('button', 'Add') },
    })
    const toolbar = screen.getByRole('toolbar', { name: 'Editing' })

    scroller.scrollTop = 40
    await fireEvent.scroll(scroller)
    expect(toolbar.classList.contains('m3-toolbar_collapsed')).toBe(true)
    expect(screen.getByRole('button', { name: 'Add' })).not.toBeNull()

    scroller.scrollTop = 20
    await fireEvent.scroll(scroller)
    expect(toolbar.classList.contains('m3-toolbar_collapsed')).toBe(false)
    await view.rerender({ label: 'Editing', scroll: 'hide', scrollTarget: scroller })
    scroller.scrollTop = 60
    await fireEvent.scroll(scroller)
    await waitFor(() => expect(toolbar.classList.contains('m3-toolbar_hidden')).toBe(true))
  })

  test('keeps a focused action visible while the page scrolls', async () => {
    const scroller = document.createElement('div')
    render(M3Toolbar, {
      props: {
        label: 'Editing',
        variant: 'floating',
        scroll: 'collapse',
        scrollTarget: scroller,
        actions: actions.slice(0, 2),
      },
      slots: { fab: () => h('button', 'Add') },
    })

    const toolbar = screen.getByRole('toolbar', { name: 'Editing' })
    screen.getByRole('button', { name: 'Bold' }).focus()
    scroller.scrollTop = 60
    await fireEvent.scroll(scroller)

    expect(toolbar.classList.contains('m3-toolbar_collapsed')).toBe(false)
  })

  test('measures available width from its parent and reserves space for custom content', async () => {
    const view = render(M3Toolbar, {
      props: { label: 'Editing', variant: 'floating', actions },
      slots: { default: () => h('span', 'Formatting') },
    })

    Object.defineProperty(view.container, 'clientWidth', { configurable: true, value: 240 })
    const custom = view.container.querySelector('.m3-toolbar__custom') as HTMLElement
    Object.defineProperty(custom, 'scrollWidth', { configurable: true, value: 120 })
    await view.rerender({ label: 'Editing', variant: 'floating', actions: [...actions] })

    expect(screen.getByRole('button', { name: 'More actions' })).not.toBeNull()
    expect(screen.getByText('Formatting')).not.toBeNull()
    expect(screen.queryByRole('button', { name: 'Image' })).toBeNull()
  })
})

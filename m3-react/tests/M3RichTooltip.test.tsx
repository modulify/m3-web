import type { M3RichTooltipExposed } from '@/components/rich-tooltip'

import { act } from '@testing-library/react'
import { createRef } from 'react'
import { fireEvent, render, waitFor } from '@testing-library/react'

import { M3RichTooltip } from '@/components/rich-tooltip'

describe('m3-react/rich-tooltip', () => {
  let target: HTMLButtonElement

  beforeEach(() => {
    target = document.createElement('button')
    document.body.append(target)
  })

  afterEach(() => target.remove())

  test('opens a transient tooltip on hover', async () => {
    const view = render(
      <M3RichTooltip target={target} overflow={[]}>
        Help
      </M3RichTooltip>
    )

    try {
      fireEvent.mouseEnter(target)

      await waitFor(() => {
        expect(document.querySelector('.m3-rich-tooltip.m3-popper_shown')).not.toBeNull()
      })
    } finally {
      view.unmount()
    }
  })

  test('opens a persistent tooltip on click', async () => {
    const view = render(
      <M3RichTooltip target={target} overflow={[]} persistent>
        Help
      </M3RichTooltip>
    )

    try {
      fireEvent.click(target)

      await waitFor(() => {
        expect(document.querySelector('.m3-rich-tooltip.m3-popper_shown')).not.toBeNull()
      })
    } finally {
      view.unmount()
    }
  })

  test('uses the tooltip role for explanatory content', async () => {
    const view = render(
      <M3RichTooltip target={target} detachTimeout={null} className="shortcut-hint" shown>
        Press Ctrl+K to search
      </M3RichTooltip>
    )

    try {
      await waitFor(() => {
        const tooltip = document.querySelector<HTMLElement>('.m3-rich-tooltip')

        expect(tooltip?.getAttribute('role')).toBe('tooltip')
        expect(tooltip?.classList.contains('shortcut-hint')).toBe(true)
        expect(tooltip?.textContent).toContain('Press Ctrl+K to search')
        expect(tooltip?.querySelector('.m3-rich-tooltip__footer')).toBeNull()
      })
    } finally {
      view.unmount()
    }
  })

  test('allows explanatory content to be omitted', async () => {
    const view = render(
      <M3RichTooltip target={target} detachTimeout={null} shown />
    )

    try {
      await waitFor(() => {
        const tooltip = document.querySelector<HTMLElement>('.m3-rich-tooltip')

        expect(tooltip?.getAttribute('role')).toBe('tooltip')
        expect(tooltip?.querySelector('.m3-rich-tooltip__content')?.textContent).toBe('')
      })
    } finally {
      view.unmount()
    }
  })

  test('uses an explicit accessible name instead of the heading', async () => {
    const view = render(
      <M3RichTooltip target={target} detachTimeout={null} aria-label="Available actions" shown>
        <M3RichTooltip.Heading>Bulk actions</M3RichTooltip.Heading>
        <M3RichTooltip.Footer>
          <button type="button">Apply</button>
        </M3RichTooltip.Footer>
      </M3RichTooltip>
    )

    try {
      await waitFor(() => {
        const dialog = document.querySelector<HTMLElement>('.m3-rich-tooltip')

        expect(dialog?.getAttribute('role')).toBe('dialog')
        expect(dialog?.getAttribute('aria-label')).toBe('Available actions')
        expect(dialog?.hasAttribute('aria-labelledby')).toBe(false)
      })
    } finally {
      view.unmount()
    }
  })

  test('keeps explicit label references alongside the accessible name and heading', async () => {
    const view = render(
      <M3RichTooltip
        target={target}
        detachTimeout={null}
        aria-label="Available actions"
        aria-labelledby="external-title"
        shown
      >
        <M3RichTooltip.Heading>Bulk actions</M3RichTooltip.Heading>
        <M3RichTooltip.Footer>
          <button type="button">Apply</button>
        </M3RichTooltip.Footer>
      </M3RichTooltip>
    )

    try {
      await waitFor(() => {
        const dialog = document.querySelector<HTMLElement>('.m3-rich-tooltip')
        const heading = dialog?.querySelector<HTMLElement>('.m3-rich-tooltip__heading')

        expect(dialog?.getAttribute('aria-labelledby')?.split(' ')).toEqual([
          'external-title',
          heading?.id,
        ])
      })
    } finally {
      view.unmount()
    }
  })

  test('labels an interactive dialog with its heading and exposes the popper', async () => {
    const tooltip = createRef<M3RichTooltipExposed>()
    const onToggle = vi.fn()
    const view = render(
      <M3RichTooltip
        ref={tooltip}
        target={target}
        overflow={[]}
        detachTimeout={null}
        aria-labelledby="external-title"
        shown
        onToggle={onToggle}
      >
        <M3RichTooltip.Heading>Bulk actions</M3RichTooltip.Heading>
        Choose an action for selected items.
        <M3RichTooltip.Footer>
          <button type="button">Apply</button>
        </M3RichTooltip.Footer>
      </M3RichTooltip>
    )

    try {
      await waitFor(() => {
        expect(tooltip.current?.el).not.toBeNull()
        expect(document.querySelector('.m3-rich-tooltip__footer button')?.textContent).toBe('Apply')
      })

      const dialog = document.querySelector<HTMLElement>('.m3-rich-tooltip')!
      const heading = dialog.querySelector<HTMLElement>('.m3-rich-tooltip__heading')!

      expect(dialog.getAttribute('role')).toBe('dialog')
      expect(dialog.getAttribute('aria-labelledby')?.split(' ')).toEqual(['external-title', heading.id])
      expect(tooltip.current?.contains(dialog)).toBe(true)

      await act(() => tooltip.current?.adjust())
      await waitFor(() => expect(dialog.classList.contains('m3-popper_shown')).toBe(true))

      act(() => tooltip.current?.hide(true, 'generic'))
      await waitFor(() => expect(onToggle).toHaveBeenLastCalledWith(false))

      act(() => tooltip.current?.show(true))
      await waitFor(() => expect(onToggle).toHaveBeenLastCalledWith(true))
    } finally {
      view.unmount()
    }
  })

  test('keeps exposed methods safe after unmount', async () => {
    const tooltip = createRef<M3RichTooltipExposed>()
    const view = render(
      <M3RichTooltip ref={tooltip} target={target} detachTimeout={null} shown>
        Help
      </M3RichTooltip>
    )

    await waitFor(() => expect(tooltip.current?.el).not.toBeNull())

    const exposed = tooltip.current!

    view.unmount()

    expect(exposed.el).toBeNull()
    expect(exposed.contains(target)).toBe(false)

    await expect(exposed.adjust()).resolves.toBeUndefined()

    expect(() => exposed.show()).not.toThrow()
    expect(() => exposed.hide()).not.toThrow()
  })
})

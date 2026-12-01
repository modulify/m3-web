import type { M3PlainTooltipExposed } from '@/components/plain-tooltip'

import { act } from '@testing-library/react'
import { createRef } from 'react'
import { fireEvent, render, waitFor } from '@testing-library/react'

import { M3PlainTooltip } from '@/components/plain-tooltip'

describe('m3-react/plain-tooltip', () => {
  let target: HTMLButtonElement

  beforeEach(() => {
    target = document.createElement('button')
    target.setAttribute('aria-describedby', 'existing-hint')
    document.body.append(target)
  })

  afterEach(() => target.remove())

  test('shows a focused plain tooltip and restores its target description on unmount', async () => {
    const view = render(
      <M3PlainTooltip target={target} overflow={[]}>Settings</M3PlainTooltip>
    )

    try {
      fireEvent.focus(target)

      await waitFor(() => {
        const tooltip = document.querySelector<HTMLElement>('.m3-plain-tooltip')

        expect(tooltip?.classList.contains('m3-popper_shown')).toBe(true)
        expect(tooltip?.getAttribute('role')).toBe('tooltip')
        expect(tooltip?.textContent).toBe('Settings')
        expect(target.getAttribute('aria-describedby')?.split(' ')).toEqual([
          'existing-hint',
          tooltip?.id,
        ])
      })

      fireEvent.blur(target)
      expect(document.querySelector('.m3-plain-tooltip')?.classList.contains('m3-popper_shown')).toBe(true)
      await waitFor(() => {
        expect(document.querySelector('.m3-plain-tooltip')?.classList.contains('m3-popper_shown')).toBe(false)
      }, { timeout: 2200 })
    } finally {
      view.unmount()
    }

    expect(target.getAttribute('aria-describedby')).toBe('existing-hint')
  })

  test('preserves a description that already references the tooltip', () => {
    target.setAttribute('aria-describedby', 'existing-hint settings-hint')
    const view = render(
      <M3PlainTooltip id="settings-hint" target={target}>Settings</M3PlainTooltip>
    )

    expect(target.getAttribute('aria-describedby')).toBe('existing-hint settings-hint')
    view.unmount()
    expect(target.getAttribute('aria-describedby')).toBe('existing-hint settings-hint')
  })

  test('releases its target description when none existed before mounting', async () => {
    target.removeAttribute('aria-describedby')
    const view = render(
      <M3PlainTooltip id="" target={target}>Settings</M3PlainTooltip>
    )

    expect(target.getAttribute('aria-describedby')).toMatch(/^m3-plain-tooltip-/)
    fireEvent.focus(target)
    await waitFor(() => {
      const tooltip = document.querySelector<HTMLElement>('.m3-plain-tooltip')

      expect(tooltip?.id).toBe(target.getAttribute('aria-describedby'))
    })

    view.unmount()
    expect(target.hasAttribute('aria-describedby')).toBe(false)
  })

  test('tolerates a missing target and exposes the popper methods', async () => {
    const tooltip = createRef<M3PlainTooltipExposed>()
    const view = render(
      <M3PlainTooltip ref={tooltip} target={null}>Settings</M3PlainTooltip>
    )

    expect(tooltip.current?.el).toBeNull()

    view.rerender(
      <M3PlainTooltip ref={tooltip} target={target} detachTimeout={null} shown>
        Settings
      </M3PlainTooltip>
    )

    await waitFor(() => expect(tooltip.current?.el).not.toBeNull())

    const exposed = tooltip.current!
    expect(exposed.contains(exposed.el)).toBe(true)
    await act(() => exposed.adjust())
    act(() => exposed.hide())
    act(() => exposed.show())

    view.unmount()

    expect(exposed.el).toBeNull()
    expect(exposed.contains(target)).toBe(false)
    await expect(exposed.adjust()).resolves.toBeUndefined()
    expect(() => exposed.show()).not.toThrow()
    expect(() => exposed.hide()).not.toThrow()
  })
})

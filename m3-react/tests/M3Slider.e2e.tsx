import type { M3SliderValue } from '@/components/slider'

import { act } from '@testing-library/react'
import { page } from 'vitest/browser'
import { render } from '@testing-library/react'
import { userEvent } from 'vitest/browser'
import { useState } from 'react'

import { M3Icon } from '@/components/icon'
import { M3Slider } from '@/components/slider'

test('a stepped single slider shows its start stop and uses the secondary focus ring', async () => {
  await page.viewport(800, 600)

  const view = render(<>
    <M3Slider value={50} step={25} style={{ width: 320 }} />
    <M3Slider value={50} orientation="vertical" style={{ height: 240 }} />
  </>)

  try {
    const slider = view.container.querySelector<HTMLElement>('.m3-slider')!
    const track = slider.querySelector<HTMLElement>('.m3-slider__track')!
    const start = slider.querySelector<HTMLElement>('.m3-slider__notch-control')!
    const handle = slider.querySelector<HTMLElement>('.m3-slider__handle')!
    const colorProbe = document.createElement('span')
    colorProbe.style.color = 'var(--m3-sys-secondary)'
    slider.append(colorProbe)

    expect(getComputedStyle(start, '::before').opacity).toBe('1')
    expect(slider.classList.contains('m3-slider_md')).toBe(false)
    expect(getComputedStyle(track).height).toBe('16px')

    handle.focus()
    expect(handle.matches(':focus-visible')).toBe(true)

    const ring = getComputedStyle(handle, '::after')
    expect(ring.width).toBe('20px')
    expect(ring.height).toBe('64px')
    expect(ring.borderTopWidth).toBe('4px')
    expect(ring.borderTopColor).toBe(getComputedStyle(colorProbe).color)
    expect(ring.borderTopLeftRadius).toBe('999px')
    await vi.waitFor(() => {
      expect(getComputedStyle(handle, '::before').width).toBe('2px')
    })

    const vertical = view.container.querySelector<HTMLElement>('.m3-slider_vertical .m3-slider__handle')!
    vertical.focus()
    const verticalRing = getComputedStyle(vertical, '::after')
    expect(verticalRing.width).toBe('64px')
    expect(verticalRing.height).toBe('20px')
    await vi.waitFor(() => {
      expect(getComputedStyle(vertical, '::before').height).toBe('2px')
    })
  } finally {
    view.unmount()
  }
})

test('keeps endpoint stops 8px inside both track ends at every size', async () => {
  const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
  const orientations = ['horizontal', 'vertical'] as const
  const view = render(<>
    {sizes.flatMap(size => orientations.map(orientation => (
      <M3Slider
        key={`${size}-${orientation}`}
        size={size}
        orientation={orientation}
        value={50}
        step={25}
        stopIndicators="all"
        style={orientation === 'vertical' ? { height: 240 } : { width: 320 }}
      />
    )))}
  </>)

  try {
    const sliders = [...view.container.querySelectorAll<HTMLElement>('.m3-slider')]

    for (const slider of sliders) {
      const vertical = slider.classList.contains('m3-slider_vertical')
      const track = slider.querySelector<HTMLElement>('.m3-slider__track')!
      const active = slider.querySelector<HTMLElement>('.m3-slider__filler_active')!
      const inactive = slider.querySelector<HTMLElement>('.m3-slider__filler_max')!
      const stops = slider.querySelectorAll<HTMLElement>('.m3-slider__notch-control')
      const trackRect = track.getBoundingClientRect()
      const startRect = stops.item(0).getBoundingClientRect()
      const endRect = stops.item(stops.length - 1).getBoundingClientRect()
      const startCenter = vertical
        ? (startRect.top + startRect.bottom) / 2
        : (startRect.left + startRect.right) / 2
      const endCenter = vertical
        ? (endRect.top + endRect.bottom) / 2
        : (endRect.left + endRect.right) / 2

      expect(startCenter).toBeCloseTo(vertical ? trackRect.bottom : trackRect.left, 0)
      expect(endCenter).toBeCloseTo(vertical ? trackRect.top : trackRect.right, 0)
      expect(vertical
        ? getComputedStyle(active, '::before').bottom
        : getComputedStyle(active, '::before').left).toBe('-8px')
      expect(vertical
        ? getComputedStyle(inactive, '::before').top
        : getComputedStyle(inactive, '::before').right).toBe('-8px')
    }
  } finally {
    view.unmount()
  }
})

test('centered slider restores the endpoint marker after moving to the opposite end', async () => {
  const Centered = () => {
    const [value, setValue] = useState(-50)

    return <M3Slider
      type="centered"
      min={-50}
      max={50}
      value={value}
      style={{ width: 320 }}
      onUpdate={(next) => setValue(Array.isArray(next) ? next[1] : next)}
    />
  }

  const view = render(<Centered />)

  try {
    const [left, right] = [...view.container.querySelectorAll<HTMLElement>('.m3-slider__notch')]

    await vi.waitFor(() => expect(left.classList.contains('m3-slider__notch_hidden')).toBe(true))
    await act(async () => userEvent.click(right.firstElementChild!))
    await vi.waitFor(() => {
      expect(left.classList.contains('m3-slider__notch_hidden')).toBe(false)
      expect(right.classList.contains('m3-slider__notch_hidden')).toBe(true)
    })
  } finally {
    view.unmount()
  }
})

test('pressing the left centered handle leaves the gap to the right of center unchanged', async () => {
  const view = render(
    <M3Slider type="centered" min={-50} max={50} value={-35} style={{ width: 320 }} />
  )

  try {
    const handle = view.container.querySelector<HTMLElement>('.m3-slider__handle')!
    const inactive = view.container.querySelector<HTMLElement>('.m3-slider__filler_max')!
    const centerGap = () => getComputedStyle(inactive, '::before').insetInlineStart

    expect(centerGap()).toBe('6px')
    await act(async () => {
      handle.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }))
    })
    expect(handle.parentElement?.classList.contains('m3-slider__value_pressed')).toBe(true)
    expect(getComputedStyle(inactive).getPropertyValue('--m3-slider-gap-start')).toBe('')
    expect(centerGap()).toBe('6px')
  } finally {
    await act(async () => window.dispatchEvent(new MouseEvent('mouseup', { bubbles: true })))
    view.unmount()
  }
})

test('pressed geometry follows the active range handle across a crossing', async () => {
  await page.viewport(800, 600)

  const Range = () => {
    const [value, setValue] = useState<M3SliderValue>([25, 75])

    return <M3Slider
      type="range"
      value={value}
      style={{ width: 320 }}
      onUpdate={setValue}
    />
  }

  const view = render(<Range />)

  try {
    const track = view.container.querySelector<HTMLElement>('.m3-slider__track')!
    const active = view.container.querySelector<HTMLElement>('.m3-slider__filler_active')!
    const [minimum, maximum] = [...view.container.querySelectorAll<HTMLElement>('.m3-slider__handle')]
    const x = (percentage: number) => {
      const bounds = track.getBoundingClientRect()
      return bounds.left + bounds.width * percentage / 100
    }

    await act(async () => {
      minimum.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0, clientX: x(25) }))
    })
    await vi.waitFor(() => {
      expect(getComputedStyle(minimum, '::before').width).toBe('2px')
    })

    await act(async () => {
      window.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, clientX: x(90) }))
    })
    await vi.waitFor(() => {
      expect(minimum.parentElement?.classList.contains('m3-slider__value_pressed')).toBe(false)
      expect(maximum.parentElement?.classList.contains('m3-slider__value_pressed')).toBe(true)
      expect(getComputedStyle(minimum, '::before').width).toBe('4px')
      expect(getComputedStyle(maximum, '::before').width).toBe('2px')
      expect(getComputedStyle(active).getPropertyValue('--m3-slider-gap-end').trim()).toBe('5px')
      expect(getComputedStyle(active).getPropertyValue('--m3-slider-gap-start')).toBe('')
    })

    await act(async () => {
      window.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }))
    })
    await vi.waitFor(() => {
      expect(getComputedStyle(maximum, '::before').width).toBe('4px')
      expect(getComputedStyle(active).getPropertyValue('--m3-slider-gap-end')).toBe('')
    })
  } finally {
    view.unmount()
  }
})

test('end stops align with handles and long values stay inside the indicator', async () => {
  await page.viewport(800, 600)

  const Example = () => {
    const [horizontal, setHorizontal] = useState(250000)
    const [vertical, setVertical] = useState(50)

    return <>
      <M3Slider
        size="xl"
        value={horizontal}
        max={1000000}
        ariaHandle={{ label: 'Horizontal' }}
        style={{ width: 320 }}
        valueIndicator
        onUpdate={(value) => {
          setHorizontal(Array.isArray(value) ? value[1] : value)
        }}
      />
      <M3Slider
        orientation="vertical"
        value={vertical}
        ariaHandle={{ label: 'Vertical' }}
        style={{ height: 240 }}
        onUpdate={(value) => {
          setVertical(Array.isArray(value) ? value[1] : value)
        }}
      />
    </>
  }

  const view = render(<Example />)

  try {
    const sliders = [...view.container.querySelectorAll<HTMLElement>('.m3-slider')]

    for (const slider of sliders) {
      const stop = slider.querySelectorAll<HTMLElement>('.m3-slider__notch-control').item(1)
      const handle = slider.querySelector<HTMLElement>('.m3-slider__handle')!

      await act(async () => userEvent.click(stop))
      await vi.waitFor(() => {
        const stopRect = stop.getBoundingClientRect()
        const handleRect = handle.getBoundingClientRect()
        const vertical = slider.classList.contains('m3-slider_vertical')
        const stopCenter = vertical
          ? (stopRect.top + stopRect.bottom) / 2
          : (stopRect.left + stopRect.right) / 2
        const handleCenter = vertical
          ? (handleRect.top + handleRect.bottom) / 2
          : (handleRect.left + handleRect.right) / 2

        expect(handleCenter).toBeCloseTo(stopCenter, 0)
      })
    }

    const handle = sliders[0]!.querySelector<HTMLElement>('.m3-slider__handle')!
    expect(handle.getAttribute('aria-valuenow')).toBe('1000000')

    await act(async () => handle.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 })))
    const indicator = sliders[0]!.querySelector<HTMLElement>('.m3-slider__indicator')!
    const text = indicator.querySelector<HTMLElement>('.m3-slider__indicator-text')!

    expect(indicator.getBoundingClientRect().width).toBe(48)
    expect(indicator.getBoundingClientRect().height).toBe(48)
    expect(text.scrollWidth).toBeGreaterThan(text.clientWidth)
    expect(text.clientWidth).toBeLessThanOrEqual(40)
    expect(text.title).toBe('1000000')

    await act(async () => document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true })))
  } finally {
    view.unmount()
  }
})

test('inset icons sit 10px inside their visible track segments', async () => {
  await page.viewport(1200, 800)

  const view = render(<>
    <M3Slider
      value={50}
      size="md"
      insetIcon={<span>Volume</span>}
      style={{ width: 320 }}
    />
    <M3Slider
      value={0}
      size="md"
      insetIcon={<span>Volume</span>}
      style={{ width: 320 }}
    />
    <M3Slider
      value={50}
      size="xl"
      insetIcon={<M3Icon name="volume_up" />}
      style={{ width: 320 }}
    />
    <M3Slider
      value={15}
      size="xl"
      insetIcon={<M3Icon name="volume_up" />}
      style={{ width: 320 }}
    />
    <M3Slider
      value={50}
      size="md"
      orientation="vertical"
      insetIcon={<span>Volume</span>}
      style={{ height: 320 }}
    />
    <M3Slider
      value={0}
      size="md"
      orientation="vertical"
      insetIcon={<span>Volume</span>}
      style={{ height: 320 }}
    />
    <M3Slider
      value={50}
      size="md"
      dir="rtl"
      insetIcon={<span>Volume</span>}
      style={{ width: 320 }}
    />
    <M3Slider
      value={0}
      size="md"
      dir="rtl"
      insetIcon={<span>Volume</span>}
      style={{ width: 320 }}
    />
    <M3Slider
      value={50}
      size="xl"
      insetIcon={<span>Volume</span>}
      style={{ width: 120 }}
    />
  </>)

  try {
    const sliders = [...view.container.querySelectorAll<HTMLElement>('.m3-slider')]

    await vi.waitFor(() => {
      expect(sliders.at(-1)!.querySelector('.m3-slider__icon')).toBeNull()
    })

    for (const [index, slider] of sliders.slice(0, -1).entries()) {
      const icon = slider.querySelector<HTMLElement>('.m3-slider__icon')!
      const segment = icon.parentElement!
      const segmentRect = segment.getBoundingClientRect()
      const iconRect = icon.getBoundingClientRect()
      const pseudo = getComputedStyle(segment, '::before')
      const vertical = slider.classList.contains('m3-slider_vertical')
      const rtl = getComputedStyle(slider).direction === 'rtl'

      const expectedSegment = index === 1 || index === 3 || index === 5 || index === 7
        ? 'm3-slider__filler_max'
        : 'm3-slider__filler_active'

      expect(segment.classList.contains(expectedSegment)).toBe(true)

      const inset = vertical
        ? segmentRect.bottom - Number.parseFloat(pseudo.bottom) - iconRect.bottom
        : rtl
          ? segmentRect.right - Number.parseFloat(pseudo.right) - iconRect.right
          : iconRect.left - segmentRect.left - Number.parseFloat(pseudo.left)

      expect(inset).toBeCloseTo(10, 0)
      expect(vertical ? iconRect.height : iconRect.width).toBe(index === 2 || index === 3 ? 32 : 24)

      if (index === 2 || index === 3) {
        expect(icon.querySelector('.m3-icon')!.getBoundingClientRect().width).toBe(32)
      }
    }
  } finally {
    view.unmount()
  }
})

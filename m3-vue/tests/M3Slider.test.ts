import { createApp } from 'vue'
import { fireEvent } from '@testing-library/vue'
import { h, ref } from 'vue'
import { render, screen } from '@testing-library/vue'

import { M3Slider } from '@/components/slider'

describe('m3-vue/slider', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  test('uses the full range when no value is supplied', () => {
    const view = render(M3Slider, { props: { min: 20, max: 120 } })

    expect(screen.getByRole('slider').getAttribute('aria-valuenow')).toBe('120')
    expect(view.container.querySelector<HTMLElement>('.m3-slider__value_max')?.style.getPropertyValue('--percentage')).toBe('100%')
  })

  test('exposes its root element and clears it after unmount', () => {
    const host = document.createElement('div')
    document.body.append(host)
    const reference = ref<{ el: HTMLDivElement | null } | null>(null)
    const app = createApp({
      render: () => h(M3Slider, { ref: reference }),
    })
    app.mount(host)
    const exposed = reference.value!

    expect(exposed.el).toBe(host.querySelector('.m3-slider'))

    app.unmount()
    host.remove()
    expect(exposed.el).toBeNull()
  })

  test('positions a value relative to a nonzero minimum', async () => {
    const view = render(M3Slider, { props: { min: 20, max: 120, value: 20 } })
    const value = view.container.querySelector<HTMLElement>('.m3-slider__value_max')

    expect(value?.style.getPropertyValue('--percentage')).toBe('0%')

    await view.rerender({ min: 20, max: 120, value: 70 })
    expect(value?.style.getPropertyValue('--percentage')).toBe('50%')

    await view.rerender({ min: 20, max: 120, value: 120 })
    expect(value?.style.getPropertyValue('--percentage')).toBe('100%')
  })

  test('positions values across a negative range', () => {
    const view = render(M3Slider, { props: { min: -50, max: 50, value: 0 } })

    expect(view.container.querySelector<HTMLElement>('.m3-slider__value_max')?.style.getPropertyValue('--percentage')).toBe('50%')
  })

  test('updates a single value from its handles and endpoint actions', async () => {
    const view = render(M3Slider, {
      props: {
        type: 'single', min: 20, max: 120, step: 20, value: 60, stopIndicators: 'all',
        ariaHandle: { label: 'Volume' },
      },
    })
    const handle = screen.getByRole('slider', { name: 'Volume' })
    const updates = () => view.emitted()['update:value']

    expect(handle.getAttribute('aria-valuemin')).toBe('20')
    expect(handle.getAttribute('aria-valuemax')).toBe('120')
    expect(handle.getAttribute('aria-valuenow')).toBe('60')
    expect(view.container.querySelector('.m3-slider_stepped')).not.toBeNull()

    await fireEvent.keyDown(handle, { code: 'Home' })
    expect(updates()?.at(-1)).toEqual([20])
    await fireEvent.keyDown(handle, { code: 'End' })
    expect(updates()?.at(-1)).toEqual([120])
    await fireEvent.keyDown(handle, { code: 'ArrowLeft' })
    expect(updates()?.at(-1)).toEqual([40])
    await fireEvent.keyDown(handle, { code: 'ArrowRight' })
    expect(updates()?.at(-1)).toEqual([80])

    await fireEvent.click(screen.getByRole('button', { name: '20' }))
    expect(updates()?.at(-1)).toEqual([20])
    await fireEvent.click(screen.getByRole('button', { name: '120' }))
    expect(updates()?.at(-1)).toEqual([120])
    await fireEvent.click(screen.getByRole('button', { name: '80' }))
    expect(updates()?.at(-1)).toEqual([80])
  })

  test('keeps range values ordered when adjusting either handle', async () => {
    const view = render(M3Slider, {
      props: {
        type: 'range', min: 20, max: 120, step: 20, value: [40, 80], stopIndicators: 'all',
        ariaHandleMin: { label: 'From' }, ariaHandleMax: { label: 'To' },
      },
    })
    const start = screen.getByRole('slider', { name: 'From' })
    const end = screen.getByRole('slider', { name: 'To' })
    const updates = () => view.emitted()['update:value']

    expect(start.getAttribute('aria-valuemax')).toBe('80')
    expect(end.getAttribute('aria-valuemin')).toBe('40')

    await fireEvent.keyDown(start, { code: 'End' })
    expect(updates()?.at(-1)).toEqual([[80, 80]])
    await fireEvent.keyDown(end, { code: 'Home' })
    expect(updates()?.at(-1)).toEqual([[40, 40]])
    await fireEvent.keyDown(start, { code: 'ArrowRight' })
    expect(updates()?.at(-1)).toEqual([[60, 80]])
    await fireEvent.keyDown(end, { code: 'ArrowLeft' })
    expect(updates()?.at(-1)).toEqual([[40, 60]])
    await fireEvent.keyDown(start, { code: 'ArrowLeft' })
    expect(updates()?.at(-1)).toEqual([[20, 80]])
    await fireEvent.keyDown(start, { code: 'Home' })
    expect(updates()?.at(-1)).toEqual([[20, 80]])
    await fireEvent.keyDown(end, { code: 'ArrowRight' })
    expect(updates()?.at(-1)).toEqual([[40, 100]])
    await fireEvent.keyDown(end, { code: 'End' })
    expect(updates()?.at(-1)).toEqual([[40, 120]])
    const beforeIgnoredKeys = updates()?.length
    await fireEvent.keyDown(start, { code: 'Escape' })
    await fireEvent.keyDown(end, { code: 'Escape' })
    expect(updates()?.length).toBe(beforeIgnoredKeys)

    await fireEvent.click(screen.getByRole('button', { name: '20' }))
    expect(updates()?.at(-1)).toEqual([[20, 80]])
    await fireEvent.click(screen.getByRole('button', { name: '120' }))
    expect(updates()?.at(-1)).toEqual([[40, 120]])

    const middle = screen.getByRole('button', { name: '60' })
    middle.classList.add('m3-slider__notch_hidden')
    const before = updates()?.length
    await fireEvent.click(middle)
    expect(updates()?.length).toBe(before)
    middle.classList.remove('m3-slider__notch_hidden')
    await fireEvent.click(middle)
    expect(updates()?.at(-1)).toEqual([[40, 60]])
    await fireEvent.click(screen.getByRole('button', { name: '40' }))
    expect(updates()?.at(-1)).toEqual([[40, 80]])
  })

  test('advances either handle to the next step without exceeding the maximum', async () => {
    const view = render(M3Slider, { props: { type: 'range', min: 0, max: 100, step: 20, value: [45, 95] } })
    const [start, end] = screen.getAllByRole('slider')

    await fireEvent.keyDown(start, { code: 'ArrowRight' })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([[60, 95]])

    await fireEvent.keyDown(end, { code: 'ArrowRight' })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([[45, 100]])
  })

  test('ignores keyboard and endpoint actions while disabled', async () => {
    const view = render(M3Slider, { props: { value: 40, disabled: true } })
    const handle = screen.getByRole('slider')

    expect(handle.getAttribute('aria-disabled')).toBe('true')
    await fireEvent.keyDown(handle, { code: 'End' })
    await fireEvent.click(screen.getByRole('button', { name: '0' }))
    await fireEvent.click(screen.getByRole('button', { name: '100' }))
    expect(view.emitted()['update:value']).toBeUndefined()
  })

  test('maps dragging to the numeric range and switches handles at a crossing', async () => {
    const view = render(M3Slider, { props: { type: 'range', min: 20, max: 120, value: [40, 80] } })
    const track = view.container.querySelector<HTMLElement>('.m3-slider__track')!
    Object.defineProperty(track, 'offsetWidth', { configurable: true, value: 100 })
    vi.spyOn(track, 'getBoundingClientRect').mockReturnValue({ left: 10, right: 110 } as DOMRect)

    const [start, end] = screen.getAllByRole('slider')
    await fireEvent.mouseDown(end, { button: 0 })
    await fireEvent.mouseMove(window, { clientX: 60 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([[40, 70]])
    await fireEvent.mouseMove(window, { clientX: 0 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([[20, 40]])
    await fireEvent.mouseUp(window)

    await fireEvent.mouseDown(start, { button: 0 })
    await fireEvent.mouseMove(window, { clientX: 110 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([[80, 120]])
    await fireEvent.mouseUp(window)
  })

  test('keeps dragging through coincident range handles in either direction', async () => {
    const view = render(M3Slider, { props: { type: 'range', value: [25, 75] } })
    const track = view.container.querySelector<HTMLElement>('.m3-slider__track')!
    Object.defineProperty(track, 'offsetWidth', { configurable: true, value: 100 })
    vi.spyOn(track, 'getBoundingClientRect').mockReturnValue({ left: 0, right: 100 } as DOMRect)

    const [start, end] = screen.getAllByRole('slider')
    await fireEvent.mouseDown(start, { button: 0 })
    expect(start.parentElement?.classList.contains('m3-slider__value_pressed')).toBe(true)
    await fireEvent.mouseMove(window, { clientX: 75 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([[75, 75]])

    await view.rerender({ type: 'range', value: [75, 75] })
    await fireEvent.mouseMove(window, { clientX: 90 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([[75, 90]])
    expect(start.parentElement?.classList.contains('m3-slider__value_pressed')).toBe(false)
    expect(end.parentElement?.classList.contains('m3-slider__value_pressed')).toBe(true)

    await view.rerender({ type: 'range', value: [75, 90] })
    await fireEvent.mouseMove(window, { clientX: 60 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([[60, 75]])
    await fireEvent.mouseUp(window)
    expect(end.parentElement?.classList.contains('m3-slider__value_pressed')).toBe(false)

    await view.rerender({ type: 'range', value: [75, 75] })
    await fireEvent.mouseDown(end, { button: 0 })
    expect(end.parentElement?.classList.contains('m3-slider__value_pressed')).toBe(true)
    await fireEvent.mouseMove(window, { clientX: 60 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([[60, 75]])
    expect(start.parentElement?.classList.contains('m3-slider__value_pressed')).toBe(true)
    expect(end.parentElement?.classList.contains('m3-slider__value_pressed')).toBe(false)
    await fireEvent.mouseUp(window)
    expect(start.parentElement?.classList.contains('m3-slider__value_pressed')).toBe(false)
  })

  test('moves the minimum when selecting left of coincident handles', async () => {
    const view = render(M3Slider, {
      props: { type: 'range', value: [50, 50], step: 25, stopIndicators: 'all' },
    })
    const track = view.container.querySelector<HTMLElement>('.m3-slider__track')!
    Object.defineProperty(track, 'offsetWidth', { configurable: true, value: 100 })
    vi.spyOn(track, 'getBoundingClientRect').mockReturnValue({ left: 0, right: 100 } as DOMRect)

    await fireEvent.click(track, { clientX: 25 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([[25, 50]])

    await fireEvent.click(track, { clientX: 75 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([[50, 75]])

    await fireEvent.click(screen.getByRole('button', { name: '0' }))
    expect(view.emitted()['update:value']?.at(-1)).toEqual([[0, 50]])

    await fireEvent.click(screen.getByRole('button', { name: '25' }))
    expect(view.emitted()['update:value']?.at(-1)).toEqual([[25, 50]])
  })

  test('ignores dragging until the track has a measurable width', async () => {
    const view = render(M3Slider, {
      props: { type: 'range', min: 20, max: 120, value: [40, 80] },
    })
    const [start, end] = screen.getAllByRole('slider')

    await fireEvent.mouseDown(start, { button: 0 })
    await fireEvent.mouseMove(window, { clientX: 40 })
    await fireEvent.mouseUp(window)
    await fireEvent.mouseDown(end, { button: 0 })
    await fireEvent.mouseMove(window, { clientX: 80 })
    await fireEvent.mouseUp(window)

    expect(view.emitted()['update:value']).toBeUndefined()
  })

  test('ignores track clicks without measurable layout', async () => {
    const view = render(M3Slider, { props: { value: 25 } })

    await fireEvent.click(view.container.querySelector('.m3-slider__track')!, { clientX: 50 })

    expect(view.emitted()['update:value']).toBeUndefined()
  })

  test('uses coarse keyboard steps while Space is held and fine steps otherwise', async () => {
    const view = render(M3Slider, { props: { value: 50 } })
    const root = view.container.querySelector<HTMLElement>('.m3-slider')!
    const handle = screen.getByRole('slider')

    await fireEvent.keyDown(root, { key: ' ', code: 'Space' })
    await fireEvent.keyDown(handle, { code: 'ArrowRight' })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([60])

    await fireEvent.keyUp(root, { key: ' ', code: 'Space' })
    await fireEvent.keyDown(handle, { code: 'ArrowLeft' })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([49])
  })

  test('keeps the indicator bounded when the domain is degenerate or value is outside it', async () => {
    const view = render(M3Slider, { props: { min: 20, max: 20, value: 20 } })
    const indicator = view.container.querySelector<HTMLElement>('.m3-slider__value_max')!
    expect(indicator.style.getPropertyValue('--percentage')).toBe('0%')

    await view.rerender({ min: 20, max: 120, value: 500 })
    expect(indicator.style.getPropertyValue('--percentage')).toBe('100%')

    await view.rerender({ min: 20, max: 120, value: -10 })
    expect(indicator.style.getPropertyValue('--percentage')).toBe('0%')
  })

  test('keeps keyboard updates inside a degenerate range', async () => {
    const view = render(M3Slider, { props: { type: 'range', min: 20, max: 20, value: [20, 20] } })
    const [start, end] = screen.getAllByRole('slider')

    await fireEvent.keyDown(start, { code: 'ArrowRight' })
    await fireEvent.keyDown(end, { code: 'ArrowLeft' })
    expect(view.emitted()['update:value']).toEqual([[[20, 20]], [[20, 20]]])
  })

  test('snaps a dragged stepped value to the nearest available stop', async () => {
    const view = render(M3Slider, { props: { min: 20, max: 120, step: 20, value: 60 } })
    const track = view.container.querySelector<HTMLElement>('.m3-slider__track')!
    Object.defineProperty(track, 'offsetWidth', { configurable: true, value: 100 })
    vi.spyOn(track, 'getBoundingClientRect').mockReturnValue({ left: 10, right: 110 } as DOMRect)

    await fireEvent.mouseDown(screen.getByRole('slider'), { button: 0 })
    await fireEvent.mouseMove(window, { clientX: 45 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([60])
    await fireEvent.mouseMove(window, { clientX: 30 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([40])
    await fireEvent.mouseMove(window, { clientX: 33 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([40])
    await fireEvent.mouseMove(window, { clientX: 200 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([120])
    await fireEvent.mouseUp(window)
  })

  test('labels both range handles and blocks dragging and stops while disabled', async () => {
    const view = render(M3Slider, {
      props: {
        type: 'range', min: 20, max: 120, step: 20, value: [40, 80],
        disabled: true, stopIndicators: 'all',
        ariaHandleMin: { labelledBy: 'start-label' }, ariaHandleMax: { labelledBy: 'end-label' },
      },
    })
    const [start, end] = screen.getAllByRole('slider')
    expect(start.getAttribute('aria-labelledby')).toBe('start-label')
    expect(end.getAttribute('aria-labelledby')).toBe('end-label')

    await fireEvent.mouseDown(start, { button: 0 })
    await fireEvent.mouseDown(end, { button: 0 })
    await fireEvent.mouseMove(window, { clientX: 60 })
    await fireEvent.touchStart(start, { touches: [{ clientX: 60 }] })
    await fireEvent.touchStart(end, { touches: [{ clientX: 60 }] })
    await fireEvent.keyDown(start, { code: 'ArrowRight' })
    await fireEvent.keyDown(end, { code: 'ArrowLeft' })
    await fireEvent.click(screen.getByRole('button', { name: '60' }))
    expect(view.emitted()['update:value']).toBeUndefined()
    expect(view.container.querySelector('.m3-slider_disabled')).not.toBeNull()
  })

  test('marks stepped stops covered by the active range and hides stops under the handles', async () => {
    const view = render(M3Slider, { props: { min: 0, max: 100, step: 25, value: 50, stopIndicators: 'all' } })
    const active = view.container.querySelector<HTMLElement>('.m3-slider__filler_active')!
    const handle = screen.getByRole('slider')
    const notches = screen.getAllByRole('button')

    vi.spyOn(active, 'getBoundingClientRect').mockReturnValue({ left: 0, right: 50 } as DOMRect)
    vi.spyOn(handle, 'getBoundingClientRect').mockReturnValue({ left: 48, right: 52 } as DOMRect)
    notches.forEach((notch, index) => {
      const position = index === 0 ? 12 : index === 4 ? 88 : index * 25
      vi.spyOn(notch.firstElementChild!, 'getBoundingClientRect').mockReturnValue({
        left: position - 8,
        right: position + 8,
      } as DOMRect)
    })

    await fireEvent.transitionEnd(view.container.querySelector('.m3-slider__value_max')!)

    expect(notches[1].classList.contains('m3-slider__notch_active')).toBe(true)
    expect(notches[2].getAttribute('aria-hidden')).toBe('true')
    expect(notches[3].classList.contains('m3-slider__notch_active')).toBe(false)

    vi.spyOn(handle, 'getBoundingClientRect').mockReturnValue({ left: 78, right: 82 } as DOMRect)
    await fireEvent.transitionEnd(view.container.querySelector('.m3-slider__value_max')!)
    expect(notches[4].getAttribute('aria-hidden')).toBe('true')

    await view.rerender({ type: 'range', min: 0, max: 100, step: 25, value: [25, 75], stopIndicators: 'all' })
    const [minHandle, maxHandle] = screen.getAllByRole('slider')
    vi.spyOn(minHandle, 'getBoundingClientRect').mockReturnValue({ left: 23, right: 27 } as DOMRect)
    vi.spyOn(maxHandle, 'getBoundingClientRect').mockReturnValue({ left: 73, right: 77 } as DOMRect)
    vi.spyOn(active, 'getBoundingClientRect').mockReturnValue({ left: 25, right: 75 } as DOMRect)

    await fireEvent.transitionEnd(view.container.querySelector('.m3-slider__value_min')!)

    expect(notches[1].getAttribute('aria-hidden')).toBe('true')
    expect(notches[2].classList.contains('m3-slider__notch_active')).toBe(true)
    expect(notches[3].getAttribute('aria-hidden')).toBe('true')
  })

  test('supports touch dragging and stops updating after touchend', async () => {
    const view = render(M3Slider, { props: { min: 0, max: 100, value: 25 } })
    const track = view.container.querySelector<HTMLElement>('.m3-slider__track')!
    Object.defineProperty(track, 'offsetWidth', { configurable: true, value: 100 })
    vi.spyOn(track, 'getBoundingClientRect').mockReturnValue({ left: 10, right: 110 } as DOMRect)

    await fireEvent.touchStart(screen.getByRole('slider'), { touches: [{ clientX: 35 }] })
    await fireEvent.touchMove(window, { touches: [{ clientX: 85 }] })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([75])

    await fireEvent.touchEnd(window)
    const updates = view.emitted()['update:value']?.length
    await fireEvent.touchMove(window, { touches: [{ clientX: 100 }] })
    expect(view.emitted()['update:value']?.length).toBe(updates)
  })

  test('ignores a touch move without active touches and resumes the drag', async () => {
    const view = render(M3Slider, { props: { value: 25 } })
    const track = view.container.querySelector<HTMLElement>('.m3-slider__track')!
    Object.defineProperty(track, 'offsetWidth', { configurable: true, value: 100 })
    vi.spyOn(track, 'getBoundingClientRect').mockReturnValue({ left: 10, right: 110 } as DOMRect)

    await fireEvent.touchStart(screen.getByRole('slider'), { touches: [{ clientX: 35 }] })
    await fireEvent.touchMove(window, { touches: [] })
    expect(view.emitted()['update:value']).toBeUndefined()

    await fireEvent.touchMove(window, { touches: [{ clientX: 85 }] })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([75])
  })

  test('ignores a drag while its track has no layout and resumes when layout returns', async () => {
    const view = render(M3Slider, { props: { value: 25 } })
    const track = view.container.querySelector<HTMLElement>('.m3-slider__track')!
    let width = 100
    Object.defineProperty(track, 'offsetWidth', { configurable: true, get: () => width })
    vi.spyOn(track, 'getBoundingClientRect').mockReturnValue({ left: 10, right: 110 } as DOMRect)

    await fireEvent.mouseDown(screen.getByRole('slider'), { button: 0 })
    await fireEvent.mouseMove(window, { clientX: 35 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([25])

    width = 0
    const updates = view.emitted()['update:value']?.length
    await fireEvent.mouseMove(window, { clientX: 60 })
    expect(view.emitted()['update:value']?.length).toBe(updates)

    width = 100
    await fireEvent.mouseMove(window, { clientX: 85 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([75])
  })

  test('stops updates when unmounted during a drag', async () => {
    const listeners = vi.spyOn(window, 'addEventListener')
    const view = render(M3Slider, { props: { value: 25 } })
    const track = view.container.querySelector<HTMLElement>('.m3-slider__track')!
    Object.defineProperty(track, 'offsetWidth', { configurable: true, value: 100 })
    vi.spyOn(track, 'getBoundingClientRect').mockReturnValue({ left: 10, right: 110 } as DOMRect)

    await fireEvent.mouseDown(screen.getByRole('slider'), { button: 0 })
    const move = listeners.mock.calls.filter(([name]) => name === 'mousemove').at(-1)?.[1] as EventListener
    view.unmount()
    await fireEvent.mouseMove(window, { clientX: 85 })
    move(new MouseEvent('mousemove', { clientX: 85 }))
    expect(view.emitted()['update:value']).toBeUndefined()
  })

  test('ignores a resize delivered after unmount', () => {
    let resize!: ResizeObserverCallback
    const frames: FrameRequestCallback[] = []
    vi.stubGlobal('ResizeObserver', class {
      constructor (callback: ResizeObserverCallback) { resize = callback }
      observe () {}
      unobserve () {}
      disconnect () {}
    })
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      frames.push(callback)
      return frames.length
    })
    vi.stubGlobal('cancelAnimationFrame', vi.fn())

    const view = render(M3Slider, { props: { value: 25 } })
    view.unmount()

    resize([], {} as ResizeObserver)
    expect(() => frames.at(-1)!(performance.now())).not.toThrow()
  })

  test('continues updating stops when a marker disappears', async () => {
    const view = render(M3Slider, {
      props: { step: 25, value: 50, stopIndicators: 'all' },
    })
    const [first, second] = screen.getAllByRole('button')
    first.firstElementChild!.remove()

    await fireEvent.transitionEnd(view.container.querySelector('.m3-slider__value_max')!)

    expect(second.getAttribute('aria-hidden')).toBe('false')
  })

  test('ignores a minimum-handle drag after changing to a single slider', async () => {
    const view = render(M3Slider, { props: { type: 'range', value: [25, 75] } })
    const track = view.container.querySelector<HTMLElement>('.m3-slider__track')!
    Object.defineProperty(track, 'offsetWidth', { configurable: true, value: 100 })
    vi.spyOn(track, 'getBoundingClientRect').mockReturnValue({ left: 0, right: 100 } as DOMRect)

    await fireEvent.mouseDown(screen.getAllByRole('slider')[0], { button: 0 })
    await view.rerender({ type: 'single', value: 75 })
    await fireEvent.mouseMove(window, { clientX: 50 })
    expect(view.emitted()['update:value']).toBeUndefined()
  })

  test('stops a range touch drag when disabled during the gesture', async () => {
    const view = render(M3Slider, {
      props: { type: 'range', min: 0, max: 100, value: [25, 75] },
    })
    const track = view.container.querySelector<HTMLElement>('.m3-slider__track')!
    Object.defineProperty(track, 'offsetWidth', { configurable: true, value: 100 })
    vi.spyOn(track, 'getBoundingClientRect').mockReturnValue({ left: 10, right: 110 } as DOMRect)

    const start = screen.getAllByRole('slider')[0]
    await fireEvent.touchStart(start, { touches: [{ clientX: 35 }] })
    await fireEvent.touchMove(window, { touches: [{ clientX: 60 }] })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([[50, 75]])

    await view.rerender({ type: 'range', min: 0, max: 100, value: [25, 75], disabled: true })
    const updates = view.emitted()['update:value']?.length
    await fireEvent.touchMove(window, { touches: [{ clientX: 85 }] })
    expect(view.emitted()['update:value']?.length).toBe(updates)

    await view.rerender({ type: 'range', min: 0, max: 100, value: [25, 75], disabled: false })
    await fireEvent.touchStart(screen.getAllByRole('slider')[0], { touches: [{ clientX: 35 }] })
    await fireEvent.touchMove(window, { touches: [{ clientX: 85 }] })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([[75, 75]])
  })

  test('rebuilds stepped stops when the step changes', async () => {
    const view = render(M3Slider, { props: { min: 0, max: 100, step: 25, value: 50, stopIndicators: 'all' } })
    const labels = () => screen.getAllByRole('button').map(button => button.getAttribute('aria-label'))

    expect(labels()).toEqual(['0', '25', '50', '75', '100'])

    await view.rerender({ min: 0, max: 100, step: 20, value: 50, stopIndicators: 'all' })
    expect(labels()).toEqual(['0', '20', '40', '60', '80', '100'])

    await view.rerender({ min: 0, max: 100, step: 25, value: 50, stopIndicators: 'all' })
    await fireEvent.transitionEnd(view.container.querySelector('.m3-slider__value_max')!)
    expect(labels()).toEqual(['0', '25', '50', '75', '100'])
  })

  test('switches stop indicators without changing the step', async () => {
    const view = render(M3Slider, { props: { step: 25, value: 50 } })
    const labels = () => screen.queryAllByRole('button').map(button => button.getAttribute('aria-label'))

    expect(labels()).toEqual(['0', '100'])
    await fireEvent.keyDown(screen.getByRole('slider'), { code: 'ArrowRight' })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([75])

    await view.rerender({ step: 25, value: 50, stopIndicators: 'all' })
    expect(labels()).toEqual(['0', '25', '50', '75', '100'])
    await fireEvent.click(screen.getByRole('button', { name: '25' }))
    expect(view.emitted()['update:value']?.at(-1)).toEqual([25])

    await view.rerender({ step: 25, value: 50, stopIndicators: 'none' })
    expect(labels()).toEqual([])
    await fireEvent.keyDown(screen.getByRole('slider'), { code: 'ArrowLeft' })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([25])

    await view.rerender({ step: 25, value: 50, stopIndicators: 'ends' })
    expect(labels()).toEqual(['0', '100'])
    await fireEvent.click(screen.getByRole('button', { name: '100' }))
    expect(view.emitted()['update:value']?.at(-1)).toEqual([100])
  })

  test('centers the active segment on zero and changes its side with the value', async () => {
    const view = render(M3Slider, { props: { type: 'centered', min: -50, max: 50, value: -20 } })
    const active = view.container.querySelector<HTMLElement>('.m3-slider__filler_active')!

    expect(view.container.querySelector('.m3-slider_negative')).not.toBeNull()
    expect(active.style.getPropertyValue('--start')).toBe('30%')
    expect(active.style.getPropertyValue('--percentage')).toBe('20%')

    await view.rerender({ type: 'centered', min: -50, max: 50, value: 20 })
    expect(view.container.querySelector('.m3-slider_negative')).toBeNull()
    expect(active.style.getPropertyValue('--start')).toBe('50%')
  })

  test('uses vertical pointer coordinates and keyboard direction', async () => {
    const view = render(M3Slider, { props: { orientation: 'vertical', value: 25 } })
    const track = view.container.querySelector<HTMLElement>('.m3-slider__track')!
    const handle = screen.getByRole('slider')
    Object.defineProperty(track, 'offsetHeight', { configurable: true, value: 100 })
    vi.spyOn(track, 'getBoundingClientRect').mockReturnValue({ top: 10, bottom: 110 } as DOMRect)

    expect(handle.getAttribute('aria-orientation')).toBe('vertical')
    await fireEvent.click(track, { clientY: 35 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([75])
    await fireEvent.mouseDown(handle, { button: 0 })
    await fireEvent.mouseMove(window, { clientY: 60 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([50])
    await fireEvent.keyDown(handle, { code: 'ArrowUp' })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([26])
    await fireEvent.keyDown(handle, { code: 'ArrowDown' })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([24])
    const count = view.emitted()['update:value']?.length
    await fireEvent.keyDown(handle, { code: 'ArrowLeft' })
    expect(view.emitted()['update:value']?.length).toBe(count)
  })

  test('uses vertical touch coordinates and ignores a missing touch', async () => {
    const view = render(M3Slider, { props: { orientation: 'vertical', value: 25 } })
    const track = view.container.querySelector<HTMLElement>('.m3-slider__track')!
    Object.defineProperty(track, 'offsetHeight', { configurable: true, value: 100 })
    vi.spyOn(track, 'getBoundingClientRect').mockReturnValue({ top: 10, bottom: 110 } as DOMRect)

    await fireEvent.touchStart(screen.getByRole('slider'), { touches: [{ clientY: 35 }] })
    await fireEvent.touchMove(window, { touches: [] })
    expect(view.emitted()['update:value']).toBeUndefined()

    await fireEvent.touchMove(window, { touches: [{ clientY: 60 }] })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([50])
    await fireEvent.touchEnd(window)
  })

  test('reverses horizontal pointer and arrow direction in RTL', async () => {
    const view = render(M3Slider, { props: { value: 25 }, attrs: { dir: 'rtl' } })
    const track = view.container.querySelector<HTMLElement>('.m3-slider__track')!
    Object.defineProperty(track, 'offsetWidth', { configurable: true, value: 100 })
    vi.spyOn(track, 'getBoundingClientRect').mockReturnValue({ left: 10, right: 110 } as DOMRect)

    await fireEvent.click(track, { clientX: 35 })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([75])
    await fireEvent.keyDown(screen.getByRole('slider'), { code: 'ArrowLeft' })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([26])
    await fireEvent.keyDown(screen.getByRole('slider'), { code: 'ArrowRight' })
    expect(view.emitted()['update:value']?.at(-1)).toEqual([24])
  })

  test('shows the value indicator on the active minimum handle', async () => {
    const view = render(M3Slider, {
      props: { type: 'range', value: [25, 75], valueIndicator: true },
    })
    const [start] = screen.getAllByRole('slider')

    await fireEvent.mouseDown(start, { button: 0 })
    expect(view.container.querySelector('.m3-slider__value_min .m3-slider__indicator')?.textContent).toBe('25')
    expect(view.container.querySelector('.m3-slider__value_max .m3-slider__indicator')).toBeNull()

    await fireEvent.mouseUp(window)
    expect(view.container.querySelector('.m3-slider__indicator')).toBeNull()
  })

  test('shows only the active value indicator and moves an inset icon at the start', async () => {
    const view = render(M3Slider, {
      props: { value: 0, valueIndicator: true, size: 'lg' },
      slots: { icon: '<span>Sound</span>' },
    })

    expect(view.container.querySelector('.m3-slider_lg')).not.toBeNull()
    expect(view.container.querySelector('.m3-slider__filler_max .m3-slider__icon')).not.toBeNull()
    expect(view.container.querySelector('.m3-slider__indicator')).toBeNull()

    await fireEvent.mouseDown(screen.getByRole('slider'), { button: 0 })
    expect(view.container.querySelector('.m3-slider__indicator')?.textContent).toBe('0')

    await view.rerender({ value: 50, valueIndicator: true, size: 'lg' })
    expect(view.container.querySelector('.m3-slider__filler_active .m3-slider__icon')).not.toBeNull()

    await view.rerender({ value: 123456, max: 123456, valueIndicator: true, size: 'lg' })
    expect(screen.getByRole('slider').getAttribute('aria-valuenow')).toBe('123456')
    expect(view.container.querySelector('.m3-slider__indicator-text')?.getAttribute('title')).toBe('123456')
  })

  test('keeps the centered default at zero and can omit stop indicators', () => {
    const view = render(M3Slider, {
      props: { type: 'centered', min: -50, max: 50, stopIndicators: 'none', size: 'xl' },
    })

    expect(screen.getByRole('slider').getAttribute('aria-valuenow')).toBe('0')
    expect(view.container.querySelector('.m3-slider_xl .m3-slider__scale')).toBeNull()
    expect(view.container.querySelector<HTMLElement>('.m3-slider__filler_active')?.style.getPropertyValue('--percentage')).toBe('0%')
  })
})

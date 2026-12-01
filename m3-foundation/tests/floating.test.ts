import type { Middleware } from '@floating-ui/dom'

import {
  describe,
  expect,
  test,
  vi,
} from 'vitest'

import { computePosition } from '../lib/popper/floating'

const shifted = vi.hoisted(() => ({ x: 90 }))

vi.mock('@floating-ui/dom', () => ({
  computePosition: vi.fn(async (_target: unknown, _element: unknown, options: { middleware: Middleware[] }) => {
    const shift = options.middleware.find(entry => entry.name === 'shift')!
    const state = { x: 97, y: 20 } as Parameters<Middleware['fn']>[0]
    const result = await shift.fn(state)

    return {
      x: result.x,
      y: result.y,
      placement: 'bottom',
      strategy: 'absolute',
      middlewareData: {},
    }
  }),
  flip: vi.fn(),
  hide: vi.fn(),
  offset: vi.fn(),
  shift: vi.fn(() => ({
    name: 'shift',
    fn: async () => ({ x: shifted.x, y: 20 }),
  })),
}))

describe('popper floating position', () => {
  const position = async (shiftStep: number) => {
    const element = { style: { position: '', transform: '' } } as HTMLElement

    await computePosition(element, {} as Element, {
      placement: 'bottom',
      strategy: 'absolute',
      boundary: 'clippingAncestors',
      offsetMainAxis: 0,
      offsetCrossAxis: 0,
      shiftStep,
      overflow: ['shift'],
      onReferenceHidden: vi.fn(),
    })

    return element.style.transform
  }

  test('rounds the required shift away from the edge in configured steps', async () => {
    shifted.x = 90
    expect(await position(0)).toBe('translate3d(90px,20px,0)')
    expect(await position(8)).toBe('translate3d(89px,20px,0)')

    shifted.x = 102
    expect(await position(8)).toBe('translate3d(105px,20px,0)')
  })
})

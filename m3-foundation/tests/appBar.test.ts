import { describe, expect, it } from 'vitest'

import { getAppBarExpandedHeight, getAppBarScrollState } from '../lib/appBar'

describe('getAppBarScrollState', () => {
  it('separates scroll-under from hiding', () => {
    expect(getAppBarScrollState(0, 20, false, 'pinned')).toEqual({ under: true, hidden: false, collapsed: false })
    expect(getAppBarScrollState(20, 30, false, 'hide')).toEqual({ under: true, hidden: true, collapsed: false })
    expect(getAppBarScrollState(30, 20, true, 'hide')).toEqual({ under: true, hidden: false, collapsed: false })
    expect(getAppBarScrollState(20, 0, true, 'hide')).toEqual({ under: false, hidden: false, collapsed: false })
  })

  it('collapses medium and large bars while the page is away from the top', () => {
    expect(getAppBarScrollState(0, 1, false, 'collapse')).toEqual({ under: true, hidden: false, collapsed: true })
    expect(getAppBarScrollState(30, 0, false, 'collapse')).toEqual({ under: false, hidden: false, collapsed: false })
  })
})

describe('getAppBarExpandedHeight', () => {
  it('lets multi-line content grow past its nominal minimum', () => {
    expect(getAppBarExpandedHeight('medium', false, 48)).toBe(112)
    expect(getAppBarExpandedHeight('medium', true, 100)).toBe(156)
    expect(getAppBarExpandedHeight('large', true, 124)).toBe(180)
  })
})

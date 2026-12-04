import { createApp, h, nextTick } from 'vue'
import { page } from 'vitest/browser'

import { M3FabMenu } from '@/components/fab-menu'

test('compact FAB menu keeps its actions visible during the closing motion', async () => {
  await page.viewport(600, 500)
  const mountPoint = document.createElement('div')
  mountPoint.style.padding = '200px'
  document.body.append(mountPoint)
  const actions = [
    { label: 'New document' },
    { label: 'New folder' },
  ]
  const app = createApp({
    render: () => h(M3FabMenu, { layout: 'compact', menuLabel: 'Create content', actions }),
  })
  app.mount(mountPoint)

  try {
    const trigger = mountPoint.querySelector<HTMLButtonElement>('.m3-fab-menu__anchor')!
    trigger.click()
    await nextTick()
    await vi.waitFor(() => expect(document.querySelector('.m3-fab-menu.m3-popper_shown')).not.toBeNull())

    const panel = document.querySelector<HTMLElement>('.m3-fab-menu')!
    const action = panel.querySelector<HTMLElement>('.m3-fab-menu__action')!
    const close = panel.querySelector<HTMLButtonElement>('.m3-fab-menu__close')!
    close.click()
    await nextTick()
    await vi.waitFor(() => expect(panel.classList.contains('m3-popper_shown')).toBe(false))

    expect(getComputedStyle(panel).visibility).toBe('visible')
    expect(getComputedStyle(trigger).transitionDelay).toBe('0s, 0s')
    expect(getComputedStyle(action).animationName).toBe('m3-fab-menu-action-out, m3-fab-menu-fade-out')
    expect(getComputedStyle(action).animationDuration).toBe('0.35s, 0.15s')
    expect(getComputedStyle(close).animationName).toBe('m3-fab-menu-close-out, m3-fab-menu-fade-out')
    await vi.waitFor(() => expect(getComputedStyle(panel).visibility).toBe('hidden'))
  } finally {
    app.unmount()
    mountPoint.remove()
  }
})

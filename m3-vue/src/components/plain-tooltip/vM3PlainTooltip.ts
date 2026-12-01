import type { App } from 'vue'
import type { Definition } from './types'
import type { DirectiveHook } from 'vue'
import type { M3PlainTooltipCollectorMethods } from './M3PlainTooltipCollector'
import type { ObjectDirective, VNode } from 'vue'

import { createApp } from 'vue'

import M3PlainTooltipCollector from './M3PlainTooltipCollector'

let app: App | null = null
let vm: M3PlainTooltipCollectorMethods | null = null

// getCurrentInstance().appContext.app
const init = () => {
  if (app === null && typeof document !== 'undefined') {
    app = createApp(M3PlainTooltipCollector)
    vm = app.mount(document.createElement('div')) as unknown as M3PlainTooltipCollectorMethods
  }
}

const bind: DirectiveHook<Element, VNode|null, string | Partial<Definition>> = (
  el,
  binding
) => {
  const definition: Definition = {
    content: null,
    disabled: false,
    ...(typeof binding.value === 'string'
      ? { content: binding.value }
      : binding.value),
  }

  if (!definition.content || definition.disabled) {
    vm?.release(el)
  } else {
    if (vm?.has(el)) {
      vm?.update([el, definition])
    } else {
      init()
      vm?.add([el, definition])
    }
  }
}

export default {
  beforeMount: bind,
  updated: bind,
  beforeUnmount (el: Element) {
    vm?.release(el)
  },
} as ObjectDirective<Element, string | Definition>

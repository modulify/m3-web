import type { Definition, Entry } from './types'
import type { Ref } from 'vue'

import isEqual from 'lodash.isequal'
import { mergeIdRefs } from '@modulify/m3-foundation/lib/dom'

let nextId = 0

const update = (entry: Entry, { content, ...options }: Definition) => {
  if (entry.content !== content) {
    entry.content = content
  }

  if (!isEqual(entry.options, options)) {
    entry.options = options
  }
}

export const useCollection = (collection: Ref<[Element, Entry][]>) => {
  return ({
    has: (el: Element) => collection.value.some(([_el]) => _el === el),
    add: ([el, { content, ...options }]: [Element, Definition]) => {
      const id = `m3-plain-tooltip-${++nextId}`
      collection.value.push([el, { id, content, options }])
      el.setAttribute('aria-describedby', mergeIdRefs(el.getAttribute('aria-describedby'), id)!)

      el.classList.toggle('m3-plain-tooltip-target', true)
      el.classList.toggle('m3-plain-tooltip-target_active', options.shown)
    },
    update: ([el, definition]: [Element, Definition]) => {
      const [, _entry] = collection.value.find(([_el]) => _el === el) ?? []
      if (_entry) {
        update(_entry, definition)
        if (definition.shown !== undefined) {
          el.classList.toggle('m3-plain-tooltip-target_active', definition.shown)
        }
      }
    },
    release: (el: Element) => {
      const entry = collection.value.find(([_el]) => _el === el)?.[1]
      collection.value = collection.value.filter(([_el]) => _el !== el)

      if (entry) {
        const remaining = el.getAttribute('aria-describedby')
          ?.split(/\s+/)
          .filter(value => value && value !== entry.id)
          .join(' ')

        if (remaining) el.setAttribute('aria-describedby', remaining)
        else el.removeAttribute('aria-describedby')
      }

      el.classList.toggle('m3-plain-tooltip-target', false)
      el.classList.toggle('m3-plain-tooltip-target_active', false)
    },
  })
}

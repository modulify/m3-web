import type {
  Trigger,
  TriggerHandler,
  TriggerSchema,
} from '../../types/components/popper'

import isEqual from 'lodash.isequal'

const isArray = Array.isArray
const normalize = (triggers: Trigger[] | TriggerSchema): Required<TriggerSchema> => {
  const show = isArray(triggers) ? triggers : triggers.show ?? []
  const hide = isArray(triggers) ? triggers : triggers.hide ?? []

  return {
    show: [...show],
    hide: [...hide],
  }
}

export default class Listener {
  private _target: EventTarget | null = null
  private _triggers: Required<TriggerSchema> = {
    show: [],
    hide: [],
  }

  private _listeners: Array<{
    type: string;
    handler: TriggerHandler;
    capture: boolean;
  }> = []
  private _holdTimeout: ReturnType<typeof setTimeout> | null = null
  private _holdShown = false
  private _suppressClickUntil = 0
  private _hovered = false
  private _focused = false

  private readonly _onShow: TriggerHandler
  private readonly _onHide: TriggerHandler

  constructor (onShow: TriggerHandler, onHide: TriggerHandler) {
    this._onShow = onShow
    this._onHide = onHide
  }

  get target (): EventTarget | null {
    return this._target
  }

  set target (target: EventTarget | null) {
    if (target !== this._target) {
      this._unsubscribe()
      this._target = target
      if (target) {
        this._listeners.forEach(({ type, handler, capture }) => {
          target.addEventListener(type, handler, capture)
        })
      }
    }
  }

  get triggers (): Required<TriggerSchema> {
    return this._triggers
  }

  set triggers (triggers: Trigger[] | TriggerSchema) {
    if (!isEqual(triggers, this._triggers)) {
      this.stop()
      this._triggers = normalize(triggers)
      if (this._target) {
        this._subscribe(this._target)
      }
    }
  }

  start (target: EventTarget, triggers: Trigger[] | TriggerSchema) {
    this._target = target
    this._triggers = normalize(triggers)
    this._subscribe(target)
  }

  stop (): void {
    this._unsubscribe()
    this._listeners = []
  }

  private _add (target: EventTarget, type: string, handler: TriggerHandler, options: AddEventListenerOptions = {}) {
    const { capture = false, passive = true } = options
    this._listeners.push({ type, handler, capture })
    target.addEventListener(type, handler, { capture, passive })
  }

  private _subscribe (target: EventTarget) {
    const pairedTriggers: Trigger[] = ['hover', 'focus']
    const pairedFocusAndHover = pairedTriggers.every(trigger =>
      this._triggers.show.includes(trigger) && this._triggers.hide.includes(trigger)
    )
    const ordinary = (trigger: Trigger) => trigger !== 'hold'
      && (!pairedFocusAndHover || (trigger !== 'hover' && trigger !== 'focus'))

    this._triggers.show.filter(ordinary).forEach(t => this._add(target, {
      hover: 'mouseenter',
      focus: 'focus',
      click: 'click',
      touch: 'touchstart',
      hold: 'touchstart',
    }[t], this._onShow))

    this._triggers.hide.filter(ordinary).forEach(t => this._add(target, {
      hover: 'mouseleave',
      focus: 'blur',
      click: 'click',
      touch: 'touchend',
      hold: 'touchend',
    }[t], this._onHide))

    if (pairedFocusAndHover) this._subscribeFocusAndHover(target)
    this._subscribeHold(target)
  }

  private _subscribeFocusAndHover (target: EventTarget) {
    this._add(target, 'mouseenter', event => {
      this._hovered = true
      this._onShow(event)
    })
    this._add(target, 'focus', event => {
      this._focused = true
      this._onShow(event)
    })
    this._add(target, 'mouseleave', event => {
      this._hovered = false
      if (!this._focused) this._onHide(event)
    })
    this._add(target, 'blur', event => {
      this._focused = false
      if (!this._hovered) this._onHide(event)
    })
  }

  private _subscribeHold (target: EventTarget) {
    if (this._triggers.show.includes('hold')) {
      this._add(target, 'touchstart', event => {
        this._clearHold()
        this._holdTimeout = setTimeout(() => {
          this._holdTimeout = null
          this._holdShown = true
          this._onShow(event)
        }, 500)
      })
    }

    if (this._triggers.show.includes('hold') || this._triggers.hide.includes('hold')) {
      const finish = (event: Event, release: boolean) => {
        this._clearHold()

        if (this._holdShown) {
          this._holdShown = false
          if (release) this._suppressClickUntil = Date.now() + 700
          if (this._triggers.hide.includes('hold')) this._onHide(event)
        }
      }

      this._add(target, 'touchmove', event => finish(event, false))
      this._add(target, 'touchend', event => finish(event, true))
      this._add(target, 'touchcancel', event => finish(event, false))
      this._add(target, 'click', event => {
        if (Date.now() < this._suppressClickUntil) {
          this._suppressClickUntil = 0
          event.preventDefault()
          event.stopImmediatePropagation()
        }
      }, { capture: true, passive: false })
    }
  }

  private _clearHold () {
    if (this._holdTimeout !== null) {
      clearTimeout(this._holdTimeout)
      this._holdTimeout = null
    }
  }

  _unsubscribe () {
    this._clearHold()
    this._holdShown = false
    this._suppressClickUntil = 0
    this._hovered = false
    this._focused = false
    const target = this._target
    if (target) {
      this._listeners.forEach(({ type, handler, capture }) => {
        target.removeEventListener(type, handler, capture)
      })
    }
  }
}

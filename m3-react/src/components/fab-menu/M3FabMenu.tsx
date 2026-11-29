import type { Action } from '@modulify/m3-foundation/types/components/fab-menu'
import type { ComponentSetupContext } from '@/utils/component'
import type { CSSProperties } from 'react'
import type { Layout } from '@modulify/m3-foundation/types/components/fab-menu'
import type { M3FabButtonExposed, M3FabButtonProps } from '@/components/fab-button'
import type { M3PopperExposed } from '@/components/popper'
import type { Placement } from '@floating-ui/dom'
import type { ReactNode, Ref } from 'react'

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { M3Button } from '@/components/button'
import { M3FabButton } from '@/components/fab-button'
import { M3Icon } from '@/components/icon'
import { M3Menu } from '@/components/menu'
import { M3Popper } from '@/components/popper'

import defineComponent from '@/utils/component'
import { toClassName } from '@/utils/styling'
import { useId } from '@/hooks'

export interface M3FabMenuAction extends Action {
  onSelect?: () => void;
}

export interface M3FabMenuProps extends Omit<M3FabButtonProps, 'ref' | 'href' | 'onToggle'> {
  ref?: Ref<M3FabButtonExposed>;
  /** Describes the actions opened by the FAB. */
  menuLabel: string;
  menu?: ReactNode | ((controls: { close: () => void }) => ReactNode);
  actions?: M3FabMenuAction[];
  layout?: Layout;
  closeLabel?: string;
  placement?: Placement;
  open?: boolean;
  onToggle?: (open: boolean) => void;
}

export default defineComponent(function M3FabMenu({
  ref: _ref,
  id,
  menuLabel,
  menu,
  actions = [],
  layout = 'web',
  closeLabel = 'Close menu',
  placement = 'top-end',
  open,
  onToggle = () => {},
  variant = 'primary-container',
  size = 'sm',
  disabled = false,
  className = '',
  children = <M3Icon name="add" />,
  ...attrs
}: M3FabMenuProps, { expose }: ComponentSetupContext<M3FabButtonExposed>) {
  const trigger = useRef<M3FabButtonExposed | null>(null)
  const closeButton = useRef<M3FabButtonExposed | null>(null)
  const compactPanel = useRef<M3PopperExposed | null>(null)
  const [target, setTarget] = useState<HTMLButtonElement | null>(null)
  const [internalOpen, setInternalOpen] = useState(open ?? false)
  const [available, setAvailable] = useState(0)
  const [direction, setDirection] = useState<'ltr' | 'rtl'>('ltr')
  const uid = useId(id, 'm3-fab-menu')
  const menuId = uid + '-menu'
  const isOpen = !disabled && internalOpen
  const compact = layout === 'compact'
  const color = (() => {
    if (variant.startsWith('secondary')) return 'secondary'
    if (variant.startsWith('tertiary')) return 'tertiary'
    return 'primary'
  })()

  expose({
    get el () { return trigger.current?.el ?? null },
    click: () => trigger.current?.click(),
    focus: () => trigger.current?.focus(),
    blur: () => trigger.current?.blur(),
  })

  useEffect(() => {
    if (open !== undefined) setInternalOpen(open)
  }, [open])

  useLayoutEffect(() => {
    if (!compact || !target || !isOpen) return

    const measure = () => {
      setAvailable(Math.max(0, Math.floor(target.getBoundingClientRect().top - 16)))
      setDirection(getComputedStyle(target).direction === 'rtl' ? 'rtl' : 'ltr')
    }
    measure()
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', measure, true)

    return () => {
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure, true)
    }
  }, [compact, target, isOpen])

  const captureTarget = useCallback((instance: M3FabButtonExposed | null) => {
    trigger.current = instance
    const element = instance?.el
    setTarget(element instanceof HTMLButtonElement ? element : null)
  }, [])

  const toggle = (next: boolean) => {
    setInternalOpen(next)
    onToggle(next)
  }

  const onCompactHide = () => {
    if (compactPanel.current?.el?.contains(document.activeElement)) {
      requestAnimationFrame(() => trigger.current?.focus())
    }
  }

  return <>
    <M3FabButton
      ref={captureTarget}
      id={uid}
      variant={variant}
      size={size}
      disabled={disabled}
      aria-label={menuLabel}
      aria-haspopup={compact ? undefined : 'menu'}
      aria-expanded={isOpen}
      aria-controls={menuId}
      aria-hidden={compact && isOpen ? true : undefined}
      tabIndex={compact && isOpen ? -1 : undefined}
      className={toClassName([className, {
        'm3-fab-menu__anchor': compact,
        'm3-fab-menu__anchor_open': compact && isOpen,
      }])}
      {...attrs}
    >
      {children}
    </M3FabButton>
    {compact ? (
      <M3Popper
        ref={compactPanel}
        id={menuId}
        target={target}
        shown={isOpen}
        disabled={disabled}
        targetTriggers={['click']}
        placement={direction === 'rtl' ? 'top-start' : 'top-end'}
        offsetMainAxis={-56}
        className={toClassName({
          'm3-fab-menu': true,
          'm3-fab-menu_secondary': color === 'secondary',
          'm3-fab-menu_tertiary': color === 'tertiary',
          'm3-fab-menu_md': size === 'md',
          'm3-fab-menu_lg': size === 'lg',
        })}
        style={{ '--m3-fab-menu-available': `${available}px`, direction } as CSSProperties}
        role="group"
        aria-label={menuLabel}
        hideOnMissClick
        onToggle={next => {
          toggle(next)
          if (next) requestAnimationFrame(() => closeButton.current?.focus())
        }}
        onHide={onCompactHide}
      >
        <M3FabButton
          ref={closeButton}
          variant={color}
          aria-label={closeLabel}
          aria-expanded={isOpen}
          aria-controls={menuId}
          className="m3-fab-menu__close"
          onClick={() => toggle(false)}
        >
          <M3Icon name="close" />
        </M3FabButton>
        <div className="m3-fab-menu__actions">
          {actions.map((action, index) => (
            <M3Button
              key={index}
              size="md"
              className="m3-fab-menu__action"
              disabled={action.disabled}
              aria-label={action.label}
              style={{
                '--m3-fab-menu-order': actions.length - index - 1,
                '--m3-fab-menu-exit-order': index,
              } as CSSProperties}
              onClick={() => {
                action.onSelect?.()
                toggle(false)
              }}
            >
              {action.icon && <M3Icon name={action.icon} />}
              {action.label}
            </M3Button>
          ))}
        </div>
      </M3Popper>
    ) : (
      <M3Menu
        id={menuId}
        target={target}
        shown={isOpen}
        disabled={disabled}
        placement={placement}
        offsetMainAxis={4}
        onToggle={toggle}
      >
        {typeof menu === 'function' ? menu({ close: () => toggle(false) }) : menu}
      </M3Menu>
    )}
  </>
})

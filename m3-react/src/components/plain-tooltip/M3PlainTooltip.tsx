import type { ComponentSetupContext } from '@/utils/component'
import type { ElementReference } from '@modulify/m3-foundation/types/dom'
import type { M3PopperExposed, M3PopperMethods, M3PopperProps } from '@/components/popper'
import type { Ref } from 'react'

import { mergeIdRefs } from '@modulify/m3-foundation/lib/dom'
import { useEffect, useId, useRef } from 'react'

import { M3Popper } from '@/components/popper'

import defineComponent from '@/utils/component'
import { toClassName } from '@/utils/styling'

export interface M3PlainTooltipProps extends Omit<M3PopperProps, 'ref' | 'children' | 'role'> {
  ref?: Ref<M3PlainTooltipExposed>;
  children: string;
}

export interface M3PlainTooltipExposed extends M3PopperMethods, ElementReference<HTMLDivElement> {}

export default defineComponent(function M3PlainTooltip({
  ref: _ref,
  id: idProp,
  target,
  targetTriggers = ['hover', 'focus', 'hold'],
  delay = { hide: 1500 },
  placement = 'top',
  offsetMainAxis = 4,
  overflow = ['flip', 'shift', 'hide'],
  className = '',
  children,
  ...props
}: M3PlainTooltipProps, { expose }: ComponentSetupContext<M3PlainTooltipExposed>) {
  const popper = useRef<M3PopperExposed | null>(null)
  const generatedId = useId()
  const id = idProp?.trim() || 'm3-plain-tooltip-' + generatedId

  useEffect(() => {
    if (!target) return

    const previous = target.getAttribute('aria-describedby')
    const alreadyLinked = previous?.split(/\s+/).includes(id) ?? false
    target.setAttribute('aria-describedby', mergeIdRefs(previous, id)!)

    return () => {
      if (alreadyLinked) return

      const current = target.getAttribute('aria-describedby')
      const remaining = current?.split(/\s+/).filter(value => value && value !== id).join(' ')
      if (remaining) target.setAttribute('aria-describedby', remaining)
      else target.removeAttribute('aria-describedby')
    }
  }, [target, id])

  expose({
    get el () { return popper.current?.el ?? null },
    show: (immediately = false) => popper.current?.show(immediately),
    hide: (immediately = false, reason = 'generic') => popper.current?.hide(immediately, reason),
    adjust: () => popper.current?.adjust() ?? Promise.resolve(),
    contains: (el: Element | null) => popper.current?.contains(el) ?? false,
  })

  return (
    <M3Popper
      ref={popper}
      id={id}
      target={target}
      targetTriggers={targetTriggers}
      delay={delay}
      placement={placement}
      offsetMainAxis={offsetMainAxis}
      overflow={overflow}
      role="tooltip"
      className={toClassName(['m3-plain-tooltip', className])}
      {...props}
    >
      {children}
    </M3Popper>
  )
})

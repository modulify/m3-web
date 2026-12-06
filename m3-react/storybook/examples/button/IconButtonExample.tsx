import type { M3ButtonExposed, M3ButtonProps } from '@/components/button'

import { useCallback, useState } from 'react'

import { M3Button } from '@/components/button'
import { M3Icon } from '@/components/icon'
import { M3PlainTooltip } from '@/components/plain-tooltip'

interface Props extends Omit<M3ButtonProps, 'children' | 'ref' | 'aria-label'> {
  icon: string;
  label: string;
}

export default function IconButtonExample({ icon, label, ...props }: Props) {
  const [target, setTarget] = useState<HTMLElement | null>(null)
  const attachTarget = useCallback((button: M3ButtonExposed | null) => {
    setTarget(button?.el ?? null)
  }, [])

  return <>
    <M3Button ref={attachTarget} aria-label={label} {...props}>
      <M3Icon name={icon} />
    </M3Button>
    <M3PlainTooltip target={target}>{label}</M3PlainTooltip>
  </>
}

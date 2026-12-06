import type { M3ButtonExposed } from '@/components/button'
import type { ToolbarAction } from '@modulify/m3-foundation/types/components/toolbar'

import { useCallback, useState } from 'react'

import { M3Button } from '@/components/button'
import { M3Icon } from '@/components/icon'
import { M3PlainTooltip } from '@/components/plain-tooltip'

import defineComponent from '@/utils/component'

interface Props {
  action: ToolbarAction;
}

export default defineComponent(function M3ToolbarAction({ action }: Props) {
  const [target, setTarget] = useState<HTMLElement | null>(null)
  const attachTarget = useCallback((button: M3ButtonExposed | null) => {
    setTarget(button?.el ?? null)
  }, [])

  return <>
    <M3Button
      ref={attachTarget}
      aria-label={action.label}
      appearance={action.selected ? 'tonal' : 'standard'}
      disabled={action.disabled}
      selected={action.selected}
      toggleable={action.selected !== undefined}
      width="medium"
      onClick={action.onClick}
    >
      <M3Icon name={action.icon} />
    </M3Button>
    <M3PlainTooltip target={target}>{action.label}</M3PlainTooltip>
  </>
})

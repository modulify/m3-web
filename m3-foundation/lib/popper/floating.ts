import type { FloatingOptions } from '../../types/components/popper'
import type { Middleware } from '@floating-ui/dom'

import {
  computePosition as _compute,
  flip,
  hide,
  offset,
  shift,
} from '@floating-ui/dom'

type PopperSide = 'top' | 'bottom' | 'left' | 'right'

export type PopperPositionResult = {
  placement: string;
  side: PopperSide;
}

const computeMiddleware = (options: Required<FloatingOptions>) => {
  const middleware: Middleware[] = []

  if (options.offsetMainAxis || options.offsetCrossAxis) {
    middleware.push(offset({
      mainAxis: Number(options.offsetMainAxis),
      crossAxis: Number(options.offsetCrossAxis),
    }))
  }

  if (options.overflow.includes('flip')) {
    middleware.push(flip({ boundary: options.boundary }))
  }

  if (options.overflow.includes('shift')) {
    const shifting = shift({ boundary: options.boundary, padding: 12 })

    middleware.push(options.shiftStep > 0 ? {
      ...shifting,
      async fn (state) {
        const result = await shifting.fn(state)
        const round = (coordinate: number, shifted: number) => {
          const distance = shifted - coordinate
          return coordinate + Math.sign(distance) * Math.ceil(Math.abs(distance) / options.shiftStep) * options.shiftStep
        }

        return {
          ...result,
          x: round(state.x, result.x!),
          y: round(state.y, result.y!),
        }
      },
    } : shifting)
  }

  if (options.overflow.includes('hide')) {
    middleware.push(hide({ strategy: 'referenceHidden' }))
  }

  return middleware
}

const toSide = (placement: string): PopperSide => placement.split('-')[0] as PopperSide

const notifyWhenReferenceHidden = (
  referenceHidden: boolean | undefined,
  onReferenceHidden: () => void
) => {
  if (referenceHidden) {
    onReferenceHidden()
  }
}

export const computePosition = async (el: HTMLElement, target: Element, options: Required<FloatingOptions> & {
  onReferenceHidden: () => void
}): Promise<PopperPositionResult> => {
  const {
    strategy,
    x,
    y,
    middlewareData,
    placement,
  } = await _compute(target, el, {
    middleware: computeMiddleware(options),
    placement: options.placement,
    strategy: options.strategy,
  })

  el.style.position = strategy
  el.style.transform = `translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`
  notifyWhenReferenceHidden(middlewareData.hide?.referenceHidden, options.onReferenceHidden)

  return { placement, side: toSide(placement) }
}

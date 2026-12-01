import type { Boundary, Placement, Strategy } from '@floating-ui/dom'

export type Delay = {
  show?: number | string;
  hide?: number | string;
}

export type OverflowBehavior = 'flip' | 'shift' | 'hide'

export type { Placement }

export type Trigger = 'hover' | 'focus' | 'click' | 'touch' | 'hold'
export type TriggerSchema = {
  show?: Trigger[],
  hide?: Trigger[],
}

export type TriggerHandler = (event: Event & { processedByM3Popper?: boolean }) => void

export type FloatingOptions = {
  placement?: Placement;
  strategy?: Strategy;
  boundary?: Boundary;
  /** number or numeric string (for templates) */
  offsetMainAxis?: number | string;
  /** number or numeric string (for templates) */
  offsetCrossAxis?: number | string;
  shiftStep?: number;
  overflow?: OverflowBehavior[];
}

export type ListeningOptions = {
  targetTriggers?: Trigger[] | TriggerSchema;
  popperTriggers?: Trigger[] | TriggerSchema;
  hideOnMissClick?: boolean;
}

export type SchedulingOptions = {
  delay?: number | string | Delay;
  detachTimeout?: number | string | null;
}

export type ShowingOptions = {
  shown?: boolean;
  container?: Element | string;
  disabled?: boolean;
  animated?: boolean;
}

export type PopperOptions = FloatingOptions
  & ListeningOptions
  & SchedulingOptions
  & ShowingOptions

export type CloserEvent<E extends Event = Event> = E & {
  m3PopperClose?: boolean;
  m3PopperCloseAll?: boolean;
}

export type CloserTarget<E extends Element = Element> = E & {
  m3PopperCloseAll?: boolean;
  m3PopperCloserTouch?: Touch;
}

export type Layout = 'web' | 'compact'

export interface Action {
  label: string;
  icon?: string;
  disabled?: boolean;
}

import type { ColorScheme } from '../../tokens/colors';

/** Colors of the theme that a ProgressBar takes by name. */
export const PROGRESS_BAR_COLOR = {
  primary: 'primary',
  success: 'success',
  warning: 'warning',
  error: 'error',
} as const;

export type ProgressBarColor = (typeof PROGRESS_BAR_COLOR)[keyof typeof PROGRESS_BAR_COLOR];

export const PROGRESS_FILL = {
  primary: 'primaryControl',
  success: 'success',
  warning: 'warning',
  error: 'error',
} as const satisfies Record<ProgressBarColor, keyof ColorScheme>;

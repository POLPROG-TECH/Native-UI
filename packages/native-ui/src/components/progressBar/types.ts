/** Colors of the theme that a ProgressBar takes by name. */
export const PROGRESS_BAR_COLOR = {
  primary: 'primary',
  success: 'success',
  warning: 'warning',
  error: 'error',
} as const;

export type ProgressBarColor = (typeof PROGRESS_BAR_COLOR)[keyof typeof PROGRESS_BAR_COLOR];

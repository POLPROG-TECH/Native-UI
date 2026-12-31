export const BADGE_VARIANT = {
  primary: 'primary',
  error: 'error',
  warning: 'warning',
  success: 'success',
  info: 'info',
} as const;

export type BadgeVariant = (typeof BADGE_VARIANT)[keyof typeof BADGE_VARIANT];

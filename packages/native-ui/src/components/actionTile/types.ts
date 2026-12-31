export const ACTION_TILE_TONE = {
  primary: 'primary',
  success: 'success',
  warning: 'warning',
  error: 'error',
  neutral: 'neutral',
} as const;

export type ActionTileTone = (typeof ACTION_TILE_TONE)[keyof typeof ACTION_TILE_TONE];

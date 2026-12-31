export const STAT_TILE_TONE = {
  neutral: 'neutral',
  primary: 'primary',
  success: 'success',
  warning: 'warning',
  error: 'error',
} as const;

export type StatTileTone = (typeof STAT_TILE_TONE)[keyof typeof STAT_TILE_TONE];

export const STAT_TILE_SIZE = { sm: 'sm', md: 'md', lg: 'lg' } as const;

export type StatTileSize = (typeof STAT_TILE_SIZE)[keyof typeof STAT_TILE_SIZE];

export const STAT_TILE_ALIGN = { left: 'left', center: 'center' } as const;

export type StatTileAlign = (typeof STAT_TILE_ALIGN)[keyof typeof STAT_TILE_ALIGN];

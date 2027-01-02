/** How the part of a bar that is not filled looks. */
export const TRACK_LOOK = {
  /** Dark enough to be seen on its own. */
  strong: 'strong',
  /** Light, so the filled part stands out. A dot marks where the bar ends. */
  soft: 'soft',
} as const;

export type TrackLook = (typeof TRACK_LOOK)[keyof typeof TRACK_LOOK];

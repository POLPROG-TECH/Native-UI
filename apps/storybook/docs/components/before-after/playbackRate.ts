export const PLAYBACK_RATE = {
  full: 1,
  half: 0.5,
  quarter: 0.25,
  tenth: 0.1,
} as const;

export type PlaybackRate = (typeof PLAYBACK_RATE)[keyof typeof PLAYBACK_RATE];

export const PLAYBACK_RATES: ReadonlyArray<PlaybackRate> = Object.values(PLAYBACK_RATE);

/** `0.5×` in English, `0,5×` in Polish. */
export function rateLabel(rate: PlaybackRate, language: string): string {
  return `${new Intl.NumberFormat(language).format(rate)}×`;
}

export interface TrackSpace {
  /** Of the whole slider, with half a thumb on both sides of the track. */
  width: number;
  thumbSize: number;
  isMirrored: boolean;
}

/** @param x From the left edge of the slider. */
export function fractionAt(x: number, { width, thumbSize, isMirrored }: TrackSpace): number {
  'worklet';

  const travel = width - thumbSize;

  if (travel <= 0) {
    return 0;
  }

  const fraction = Math.min(Math.max((x - thumbSize / 2) / travel, 0), 1);

  return isMirrored ? 1 - fraction : fraction;
}

/** @returns Points the finger is past an end of the track, negative on the left; 0 on the track. */
export function overdragAt(x: number, { width, thumbSize }: TrackSpace): number {
  'worklet';

  const inset = thumbSize / 2;

  return x - Math.min(Math.max(x, inset), Math.max(width - inset, inset));
}

import type { ViewStyle } from 'react-native';
import type { GlyphGeometry } from './glyphGeometry';

interface Point {
  x: number;
  y: number;
}

/** Corners of the check mark as fractions of the icon box, in the order of a pen. */
const START: Point = { x: 0.18, y: 0.53 };
const CORNER: Point = { x: 0.4, y: 0.75 };
const END: Point = { x: 0.83, y: 0.27 };

export interface CheckStroke {
  from: Point;
  length: number;
  angleRad: number;
}

function strokeBetween(from: Point, to: Point): CheckStroke {
  const width = to.x - from.x;
  const height = to.y - from.y;

  return {
    from,
    length: Math.hypot(width, height),
    angleRad: Math.atan2(height, width),
  };
}

export const CHECK_STROKES = {
  short: strokeBetween(START, CORNER),
  long: strokeBetween(CORNER, END),
} as const;

/** How much of the way the pen spends on the short stroke. */
export const SHORT_SHARE =
  CHECK_STROKES.short.length / (CHECK_STROKES.short.length + CHECK_STROKES.long.length);

/** A round-ended line that turns around its first point, so it can grow from there. */
export function strokeStyle(
  { from, length, angleRad }: CheckStroke,
  { box, stroke, color }: GlyphGeometry,
): ViewStyle {
  const radius = stroke / 2;

  return {
    position: 'absolute',
    left: from.x * box - radius,
    top: from.y * box - radius,
    width: length * box + stroke,
    height: stroke,
    borderRadius: radius,
    backgroundColor: color,
    transformOrigin: `${radius}px ${radius}px`,
    transform: [{ rotate: `${angleRad}rad` }],
  };
}

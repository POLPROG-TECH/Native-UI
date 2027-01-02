export interface GlyphGeometry {
  box: number;
  stroke: number;
  color: string;
}

const DEFAULT_STROKE_RATIO = 0.12;

/** @param strokeRatio Thickness as a fraction of the box. */
export function strokeOf(box: number, strokeRatio: number = DEFAULT_STROKE_RATIO): number {
  return Math.max(1, Math.round(box * strokeRatio));
}

import { springOf } from '@polprog/native-ui';

const MS_PER_SECOND = 1000;
const FULL_PERCENT = 100;

/** Where a spring from 0 to 1 stands after a time. */
export function springPosition(ms: number, durationMs: number, bounce: number): number {
  const { stiffness, damping } = springOf(durationMs, bounce);
  const frequency = Math.sqrt(stiffness);
  const ratio = damping / (2 * frequency);
  const seconds = ms / MS_PER_SECOND;
  const fade = Math.exp(-ratio * frequency * seconds);

  if (ratio >= 1) {
    return 1 - fade * (1 + frequency * seconds);
  }

  const swing = frequency * Math.sqrt(1 - ratio ** 2);

  return (
    1 -
    fade * (Math.cos(swing * seconds) + ((ratio * frequency) / swing) * Math.sin(swing * seconds))
  );
}

/** How far the first swing goes past the end, in percent of the way. */
export function overshootPercent(bounce: number): number {
  const ratio = 1 - bounce;

  return ratio >= 1
    ? 0
    : Math.round(FULL_PERCENT * Math.exp((-Math.PI * ratio) / Math.sqrt(1 - ratio ** 2)));
}

export interface CurveFrame {
  width: number;
  height: number;
  /** Time at the end of the picture. */
  spanMs: number;
  /** The way that fits above the bottom edge: 1 is the end of the move. */
  highest: number;
}

const POINTS = 96;

/** The `d` of an SVG path. */
export function curvePath(durationMs: number, bounce: number, frame: CurveFrame): string {
  const { width, height, spanMs, highest } = frame;
  const points = Array.from({ length: POINTS + 1 }, (_, index) => {
    const share = index / POINTS;
    const position = springPosition(share * spanMs, durationMs, bounce);
    const x = (share * width).toFixed(1);
    const y = (height - (position / highest) * height).toFixed(1);

    return `${x} ${y}`;
  });

  return `M${points.join('L')}`;
}

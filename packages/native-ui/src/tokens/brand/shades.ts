import { contrastRatio, resolveOnColor } from '../colorUtils';
import { chromaLimit, hexToOklch, oklchToHex, type Oklch } from '../oklch';

export type Paint = (hex: string) => string;
export type Check = (hex: string) => boolean;

/** Preferred on every fill. The resolver takes a dark ink where white is hard to read. */
export const LABEL_INK = '#FFFFFF';

const COARSE_STEP = 0.02;
const FINE_STEPS = 4;
/** A pastel gains strength on the way down, but not so much that it becomes another brand. */
const MOST_GAIN = 1.7;
const YELLOW_HUE = 1.6;

/** How yellow a hue is, from 0 to 1. In small amounts yellow looks like dirt, not like a color. */
export function yellowness(hue: number): number {
  return Math.max(0, Math.cos(hue - YELLOW_HUE));
}

/** Shades keep the hue, and as much of the strength as a screen has at the new lightness. */
export function shadesOf({ lightness, chroma, hue }: Oklch): (lightness: number) => string {
  const strength = chroma / Math.max(chromaLimit(lightness, hue), Number.EPSILON);

  return (target) => {
    const next = Math.min(1, Math.max(0, target));
    const most = Math.min(chroma * MOST_GAIN, strength * chromaLimit(next, hue));

    return oklchToHex({ lightness: next, chroma: most, hue });
  };
}

/** The color itself when it passes, otherwise the closest lighter or darker shade that does. */
export function nearestShade(hex: string, passes: Check): string {
  if (passes(hex)) {
    return hex;
  }

  const color = hexToOklch(hex);
  const shade = shadesOf(color);
  const passingSide = (distance: number) =>
    [-distance, distance].find((move) => passes(shade(color.lightness + move)));

  for (let distance = COARSE_STEP; distance <= 1; distance += COARSE_STEP) {
    const move = passingSide(distance);

    if (move !== undefined) {
      return shade(
        color.lightness + closest(move, (nearer) => passes(shade(color.lightness + nearer))),
      );
    }
  }

  return hex;
}

/** `move` passes and one coarse step before it does not: halves the gap between them. */
function closest(move: number, passes: (move: number) => boolean): number {
  let good = move;
  let bad = move - Math.sign(move) * COARSE_STEP;

  for (let step = 0; step < FINE_STEPS; step++) {
    const middle = (good + bad) / 2;

    if (passes(middle)) {
      good = middle;
    } else {
      bad = middle;
    }
  }

  return good;
}

export function carriesLabel(textContrast: number): Check {
  return (fill) =>
    contrastRatio(resolveOnColor(fill, LABEL_INK, textContrast), fill) >= textContrast;
}

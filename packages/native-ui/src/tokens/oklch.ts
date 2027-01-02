import { hexToRgb, linearChannel, rgbToHex } from './colorUtils';

/** A color as the eye orders it: equal steps of `lightness` look equal in every hue. */
export interface Oklch {
  /** From 0 (black) to 1 (white). */
  lightness: number;
  /** From 0 (gray) to about 0.32, the strongest color of a screen. */
  chroma: number;
  /** In radians. */
  hue: number;
}

type Vector = readonly [number, number, number];
type Matrix = readonly [Vector, Vector, Vector];

/* Björn Ottosson's matrices. Each row keeps its exact sum, so a gray stays a pure gray. */
const RGB_TO_CONES: Matrix = [
  [0.41222, 0.53633, 0.05145],
  [0.2119, 0.6807, 0.1074],
  [0.0883, 0.28172, 0.62998],
];
const CONES_TO_LAB: Matrix = [
  [0.21045, 0.79362, -0.00407],
  [1.978, -2.42859, 0.45059],
  [0.0259, 0.78277, -0.80867],
];
const LAB_TO_CONES: Matrix = [
  [1, 0.39634, 0.2158],
  [1, -0.10556, -0.06385],
  [1, -0.08948, -1.29149],
];
const CONES_TO_RGB: Matrix = [
  [4.07674, -3.30771, 0.23097],
  [-1.26844, 2.60976, -0.34132],
  [-0.0042, -0.70342, 1.70762],
];

const CHANNEL_MAX = 255;
const GAMMA = { limit: 0.0031308, slope: 12.92, scale: 1.055, offset: 0.055, exponent: 1 / 2.4 };

/** Half a step of an 8-bit channel, so a color on the edge of the screen counts as inside. */
const GAMUT_SLACK = 0.0005;
const STRONGEST_CHROMA = 0.4;
const SEARCH_STEPS = 10;

function multiply([first, second, third]: Matrix, [x, y, z]: Vector): Vector {
  const row = ([a, b, c]: Vector) => a * x + b * y + c * z;

  return [row(first), row(second), row(third)];
}

function each([x, y, z]: Vector, change: (value: number) => number): Vector {
  return [change(x), change(y), change(z)];
}

function toLab(hex: string): Vector {
  const cones = multiply(RGB_TO_CONES, each(hexToRgb(hex), linearChannel));

  return multiply(CONES_TO_LAB, each(cones, Math.cbrt));
}

function toLinearRgb({ lightness, chroma, hue }: Oklch): Vector {
  const lab: Vector = [lightness, chroma * Math.cos(hue), chroma * Math.sin(hue)];

  return multiply(
    CONES_TO_RGB,
    each(multiply(LAB_TO_CONES, lab), (value) => value ** 3),
  );
}

function gammaChannel(value: number): number {
  const { limit, slope, scale, offset, exponent } = GAMMA;
  const encoded = value <= limit ? value * slope : scale * value ** exponent - offset;

  return encoded * CHANNEL_MAX;
}

function isOnScreen(color: Oklch): boolean {
  return toLinearRgb(color).every((value) => value >= -GAMUT_SLACK && value <= 1 + GAMUT_SLACK);
}

/** Gives up chroma and nothing else, so the hue never shifts at the edge of the screen. */
function fitScreen(color: Oklch): Oklch {
  if (isOnScreen(color)) {
    return color;
  }

  let inside = 0;
  let outside = color.chroma;

  for (let step = 0; step < SEARCH_STEPS; step++) {
    const chroma = (inside + outside) / 2;

    if (isOnScreen({ ...color, chroma })) {
      inside = chroma;
    } else {
      outside = chroma;
    }
  }

  return { ...color, chroma: inside };
}

/** The strongest chroma a screen shows at this lightness and hue. */
export function chromaLimit(lightness: number, hue: number): number {
  return fitScreen({ lightness, hue, chroma: STRONGEST_CHROMA }).chroma;
}

export function hexToOklch(hex: string): Oklch {
  const [lightness, a, b] = toLab(hex);

  return { lightness, chroma: Math.hypot(a, b), hue: Math.atan2(b, a) };
}

export function oklchToHex(color: Oklch): string {
  return rgbToHex(...each(toLinearRgb(fitScreen(color)), gammaChannel));
}

/** How different two colors look, from 0. About 0.02 is the least difference the eye sees. */
export function colorDistance(first: string, second: string): number {
  const [l1, a1, b1] = toLab(first);
  const [l2, a2, b2] = toLab(second);

  return Math.hypot(l1 - l2, a1 - a2, b1 - b2);
}

import { worstContrast } from '../colorUtils';
import { NON_TEXT_CONTRAST } from '../controlColors';
import { colorDistance, hexToOklch } from '../oklch';
import type { SemanticRamp } from '../palettes/types';
import { carriesLabel, nearestShade, shadesOf } from './shades';

const APART = {
  distance: 0.12,
  turn: 0.06,
  mostTurn: 0.35,
  lift: 0.02,
  most: 15,
  paleFrom: 0.65,
};

/** Turned further, a deep error looks brown instead of red. */
const MOST_ERROR_TURN = 0.12;

type FeedbackPaint = (hex: string, mostTurn?: number) => string;

export interface FeedbackInputs {
  /** The fill of the brand. */
  fill: string;
  textContrast: number;
  surfaces: ReadonlyArray<string>;
}

interface Step {
  index: number;
  mostTurn: number;
}

/**
 * Shades further and further from the color. Odd steps go where the label gains
 * contrast: deeper under white, paler under a dark ink. Even steps go the other way.
 */
function shadeAway(hex: string, fill: string, { index, mostTurn }: Step): string {
  const color = hexToOklch(hex);
  const count = Math.ceil(index / 2);
  const turn = Math.min(mostTurn, APART.turn * count);
  const side = Math.sin(color.hue - hexToOklch(fill).hue) < 0 ? -1 : 1;
  const isPale = color.lightness >= APART.paleFrom;
  const isOdd = index % 2 === 1;
  const lift = isPale === isOdd ? APART.lift : -APART.lift;

  return shadesOf({ ...color, hue: color.hue + turn * side })(color.lightness + lift * count);
}

/** A feedback color that looks like the brand steps away from it, in hue and in lightness. */
export function apartFrom({ fill, textContrast, surfaces }: FeedbackInputs): FeedbackPaint {
  const isLabelReadable = carriesLabel(textContrast);
  const isSign = (hex: string) => worstContrast(hex, surfaces) >= NON_TEXT_CONTRAST;
  const distance = (hex: string) => colorDistance(hex, fill);

  return (hex, mostTurn = APART.mostTurn) => {
    const staysSign = isSign(hex);
    const usable = (shade: string) => isLabelReadable(shade) && (!staysSign || isSign(shade));
    let furthest = nearestShade(hex, usable);

    for (let step = 1; step <= 2 * APART.most && distance(furthest) < APART.distance; step++) {
      const shade = nearestShade(shadeAway(hex, fill, { index: step, mostTurn }), usable);

      furthest = distance(shade) > distance(furthest) ? shade : furthest;
    }

    return furthest;
  };
}

export function feedbackApart(ramp: SemanticRamp, paint: FeedbackPaint): SemanticRamp {
  return {
    ...ramp,
    success: paint(ramp.success),
    warning: paint(ramp.warning),
    error: paint(ramp.error, MOST_ERROR_TURN),
  };
}

/** The brand leads the charts, and the series closest to it leaves. */
export function brandChart(series: ReadonlyArray<string>, brand: string): ReadonlyArray<string> {
  const distances = series.map((color) => colorDistance(color, brand));
  const nearest = distances.indexOf(Math.min(...distances));

  return [brand, ...series.filter((_, index) => index !== nearest)];
}

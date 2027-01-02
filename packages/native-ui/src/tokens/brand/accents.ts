import { contrastRatio, worstContrast } from '../colorUtils';
import { NON_TEXT_CONTRAST } from '../controlColors';
import { colorDistance, hexToOklch, oklchToHex } from '../oklch';
import { carriesLabel, LABEL_INK, nearestShade, shadesOf, yellowness } from './shades';

interface ModeLook {
  /** Lightness of the fill for a brand without a hue that would sink into the surface. */
  inkLightness: number;
  tint: { lightness: number; chroma: number; yellowChroma: number; share: number };
  pressedStep: number;
  /** Deep and strong accents are hard to read on a dark surface. */
  text: { leastLightness: number; mostChroma: number };
  isVisible: (fill: string, surfaces: ReadonlyArray<string>) => boolean;
}

export interface AccentInputs {
  color: string;
  textContrast: number;
  /** Deepens the brand where white is hard to read on it. */
  hasWhiteLabel: boolean;
  isDark: boolean;
  /** The page and the cards on it. */
  surfaces: ReadonlyArray<string>;
  /** Everything else an accent can lie on. */
  raised: ReadonlyArray<string>;
}

/** Below this a color looks gray, so another lightness costs it nothing. */
const LEAST_BRAND_CHROMA = 0.08;
const LEAST_SURFACE_DISTANCE = 0.1;
const DEEPEST = 0.1;
const PALEST = 0.98;
/** A banner mixes a little of its color into the surface under a link. */
const TINTED_SURFACE_MARGIN = 1.02;

const LIGHT_LOOK: ModeLook = {
  inkLightness: 0.27,
  tint: { lightness: 0.95, chroma: 0.03, yellowChroma: 0.03, share: 0.3 },
  pressedStep: -0.09,
  text: { leastLightness: 0, mostChroma: 1 },
  isVisible: (fill, surfaces) =>
    surfaces.every((surface) => colorDistance(fill, surface) >= LEAST_SURFACE_DISTANCE),
};

const DARK_LOOK: ModeLook = {
  inkLightness: 0.94,
  tint: { lightness: 0.3, chroma: 0.065, yellowChroma: 0, share: 0.4 },
  pressedStep: 0.09,
  text: { leastLightness: 0.74, mostChroma: 0.15 },
  isVisible: (fill, surfaces) => worstContrast(fill, surfaces) >= NON_TEXT_CONTRAST,
};

/** Where white labels cannot be had, the search ends where it began and the label turns dark. */
function fillStart(inputs: AccentInputs, look: ModeLook): string {
  const { color, textContrast, surfaces, hasWhiteLabel } = inputs;
  const brand = hexToOklch(color);
  const isVisible = (fill: string) => look.isVisible(fill, surfaces);

  if (brand.chroma < LEAST_BRAND_CHROMA) {
    return isVisible(color) ? color : shadesOf(brand)(look.inkLightness);
  }

  return hasWhiteLabel
    ? nearestShade(
        color,
        (fill) => isVisible(fill) && contrastRatio(LABEL_INK, fill) >= textContrast,
      )
    : color;
}

function fillOf(inputs: AccentInputs, look: ModeLook): string {
  const isLabelReadable = carriesLabel(inputs.textContrast);

  return nearestShade(
    fillStart(inputs, look),
    (fill) => look.isVisible(fill, inputs.surfaces) && isLabelReadable(fill),
  );
}

/** Deeper in light mode and lighter in dark mode, unless the fill is already at that end. */
function pressedOf(fill: string, { pressedStep }: ModeLook): string {
  const color = hexToOklch(fill);
  const next = color.lightness + pressedStep;
  const isPastEnd = next < DEEPEST || next > PALEST;

  return shadesOf(color)(isPastEnd ? color.lightness - pressedStep : next);
}

function tintOf(fill: string, { tint }: ModeLook): string {
  const { chroma, hue } = hexToOklch(fill);

  return oklchToHex({
    lightness: tint.lightness,
    chroma: Math.min(chroma * tint.share, tint.chroma + tint.yellowChroma * yellowness(hue)),
    hue,
  });
}

/** Where the search for the text shade starts. */
function textStart(fill: string, { text }: ModeLook): string {
  const color = hexToOklch(fill);

  if (color.lightness >= text.leastLightness && color.chroma <= text.mostChroma) {
    return fill;
  }

  return oklchToHex({
    hue: color.hue,
    lightness: Math.max(color.lightness, text.leastLightness),
    chroma: Math.min(color.chroma, text.mostChroma),
  });
}

export function accentsOf(inputs: AccentInputs) {
  const { isDark, textContrast, surfaces, raised } = inputs;
  const look = isDark ? DARK_LOOK : LIGHT_LOOK;
  const accent = fillOf(inputs, look);
  const accentLight = tintOf(accent, look);
  const reaches = (minimum: number, backgrounds: ReadonlyArray<string>) => (shade: string) =>
    worstContrast(shade, backgrounds) >= minimum;
  const behind = [...surfaces, ...raised];

  return {
    accent,
    accentLight,
    accentDark: pressedOf(accent, look),
    accentControl: nearestShade(accent, reaches(NON_TEXT_CONTRAST, behind)),
    accentText: nearestShade(
      textStart(accent, look),
      reaches(textContrast * TINTED_SURFACE_MARGIN, [...behind, accentLight]),
    ),
  };
}

import { typedKeys } from '../../utils/typedKeys';
import { isValidHex } from '../colorUtils';
import { findPreset } from '../colors';
import { hexToOklch, oklchToHex } from '../oklch';
import type { ColorPalette, NeutralRamp } from '../palettes/types';
import { accentsOf, type AccentInputs } from './accents';
import { apartFrom, brandChart, feedbackApart } from './feedback';
import { LABEL_INK, yellowness, type Paint } from './shades';

type AccentOptions = Pick<AccentInputs, 'color' | 'textContrast' | 'hasWhiteLabel'>;

export interface BrandPaletteOptions extends AccentOptions {
  /** Share of the brand hue in the neutrals, from 0 to 1. */
  tint: number;
  /** Gives the lightness of every neutral, and the feedback colors. */
  base: ColorPalette;
}

const BRAND_PRESET = 'brand';

const NEUTRAL_CHROMA = { edge: 0.006, middle: 0.16 };
/** A brand grayer than this has little hue to share. */
const FULL_HINT_CHROMA = 0.05;
const YELLOW_CUT = 0.45;

/** Neutrals keep the lightness of the base, so its steps and contrasts stay as designed. */
function neutralPaint(color: string, tint: number): Paint {
  const { chroma, hue } = hexToOklch(color);
  const hueStrength = Math.min(1, chroma / FULL_HINT_CHROMA) * (1 - YELLOW_CUT * yellowness(hue));
  const strength = Math.min(1, Math.max(0, tint)) * hueStrength;

  return (hex) => {
    const { lightness } = hexToOklch(hex);
    const { edge, middle } = NEUTRAL_CHROMA;
    const hint = edge + middle * lightness * (1 - lightness);

    return isValidHex(hex) ? oklchToHex({ lightness, hue, chroma: strength * hint }) : hex;
  };
}

function paintAll<Key extends string>(
  colors: Readonly<Record<Key, string>>,
  paint: Paint,
): Record<Key, string> {
  const painted: Record<Key, string> = { ...colors };

  for (const key of typedKeys(painted)) {
    painted[key] = paint(painted[key]);
  }

  return painted;
}

function lightMode(base: ColorPalette, options: AccentOptions, paint: Paint) {
  const { light } = findPreset(base, base.defaultPreset);
  const bg = paint(light.bg);
  const secondary = paint(light.secondary);
  const surfaces = [bg, base.lightSurface];
  const raised = [secondary, base.lightSurfaceElevated];
  const accents = accentsOf({ ...options, isDark: false, surfaces, raised });

  return {
    preset: { bg, secondary, tertiary: paint(light.tertiary), ...accents },
    apart: apartFrom({ ...options, fill: accents.accent, surfaces: [...surfaces, ...raised] }),
  };
}

function darkMode(base: ColorPalette, options: AccentOptions, paint: Paint) {
  const { dark } = findPreset(base, base.defaultPreset);
  const surfaces = [paint(dark.bg), paint(dark.secondary)] as const;
  const raised = [paint(dark.tertiary), paint(dark.elevated)] as const;
  const [bg, secondary] = surfaces;
  const [tertiary, elevated] = raised;
  const accents = accentsOf({ ...options, isDark: true, surfaces, raised });

  return {
    preset: { bg, secondary, tertiary, elevated, ...accents },
    apart: apartFrom({ ...options, fill: accents.accent, surfaces: [...surfaces, ...raised] }),
  };
}

function edges(ramp: NeutralRamp, paint: Paint, apart: Paint): NeutralRamp {
  return { ...paintAll(ramp, paint), info: apart(ramp.info) };
}

/** One color as a whole palette, on the lightness steps of `base`. */
export function brandPalette({ base, tint, ...options }: BrandPaletteOptions): ColorPalette {
  const { neutrals, chart } = base;
  const paint = neutralPaint(options.color, tint);
  const light = lightMode(base, options, paint);
  const dark = darkMode(base, options, paint);
  const feedback = (ramps: ColorPalette['semantic']) => ({
    light: feedbackApart(ramps.light, light.apart),
    dark: feedbackApart(ramps.dark, dark.apart),
  });
  const text = base.fontColors.default;

  return {
    ...base,
    id: BRAND_PRESET,
    presets: [{ id: BRAND_PRESET, accent: options.color, light: light.preset, dark: dark.preset }],
    defaultPreset: BRAND_PRESET,
    fontColors: {
      ...base.fontColors,
      default: { light: paintAll(text.light, paint), dark: paintAll(text.dark, paint) },
    },
    semantic: feedback(base.semantic),
    highContrastSemantic: feedback(base.highContrastSemantic),
    neutrals: {
      light: edges(neutrals.light, paint, light.apart),
      dark: edges(neutrals.dark, paint, dark.apart),
    },
    textInverse: { light: LABEL_INK, dark: LABEL_INK },
    chart: {
      light: brandChart(chart.light, light.preset.accentControl),
      dark: brandChart(chart.dark, dark.preset.accentControl),
    },
  };
}

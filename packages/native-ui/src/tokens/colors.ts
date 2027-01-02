import { devWarn } from '../utils/devWarn';
import {
  darkenHex,
  getContrastText,
  lightenHex,
  normaliseHex,
  resolveOnColor,
  WCAG_AA_TEXT_CONTRAST,
} from './colorUtils';

import { resolveReadableText } from './textTokens';
import { resolveControlColors } from './controlColors';

export {
  contrastRatio,
  ensureReadable,
  getContrastText,
  resolveOnColor,
  isValidHex,
  normaliseHex,
  withAlpha,
  WCAG_AA_TEXT_CONTRAST,
} from './colorUtils';

export type { ColorScheme } from './colorScheme';
import type { ColorScheme } from './colorScheme';
import { defaultColorPalette } from './palettes/aurora';
import {
  FONT_COLOR,
  THEME_PRESET,
  type AccentShades,
  type ColorPalette,
  type FontColor,
  type NeutralRamp,
  type SemanticRamp,
  type TextRamp,
  type ThemePresetConfig,
} from './palettes/types';

export { defaultColorPalette } from './palettes/aurora';
export { THEME_PRESETS } from './palettes/presets';
export type {
  BloomPreset,
  ColorPalette,
  FontColor,
  LumenPreset,
  NeutralRamp,
  SemanticRamp,
  TextRamp,
  ThemePreset,
  ThemePresetConfig,
} from './palettes/types';

/** Colors with a meaning. Each has a fill and an `on*` color for the text on it. */
export const SEMANTIC_COLOR = {
  primary: 'primary',
  success: 'success',
  warning: 'warning',
  error: 'error',
  info: 'info',
} as const;

export type SemanticColor = (typeof SEMANTIC_COLOR)[keyof typeof SEMANTIC_COLOR];

/** Union of all ColorScheme keys - useful for type-safe color lookups */
export type ThemeColors = keyof ColorScheme;

export interface ResolveColorOptions {
  isDark: boolean;
  preset: string;
  fontColor: FontColor;
  highContrast: boolean;
  customAccent: string | null;
  /**
   * Minimum contrast ratio for text on solid fills (`on*` tokens).
   * @default WCAG_AA_TEXT_CONTRAST (4.5)
   */
  minContrast?: number;
}

interface ResolvedAccent {
  color: string;
  isCustom: boolean;
  shades: AccentShades;
}

interface PaletteRamps {
  text: TextRamp;
  semantic: SemanticRamp;
  neutrals: NeutralRamp;
  chart: ReadonlyArray<string>;
}

interface ModeTiers {
  background: string;
  surface: string;
  surfaceElevated: string;
  surfaceSecondary: string;
  accentLight: string;
  accentDark: string;
  preferredInk: string;
}

interface SchemeSource {
  isDark: boolean;
  palette: ColorPalette;
  preset: ThemePresetConfig;
  accent: ResolvedAccent;
}

const CUSTOM_ACCENT_MIX = {
  dark: { tint: 0.7, strong: 0.3 },
  light: { tint: 0.85, strong: 0.3 },
} as const;

export function findPreset(palette: ColorPalette, id: string): ThemePresetConfig {
  const found = palette.presets.find((preset) => preset.id === id);

  if (found) {
    return found;
  }

  devWarn(
    `Unknown preset "${id}" for palette "${palette.id}" - falling back to "${palette.defaultPreset}".`,
  );

  const fallback =
    palette.presets.find((preset) => preset.id === palette.defaultPreset) ?? palette.presets[0];

  if (!fallback) {
    throw new Error(`[native-ui] Palette "${palette.id}" defines no presets.`);
  }

  return fallback;
}

function resolveAccent(
  customAccent: string | null | undefined,
  shades: ThemePresetConfig['light'],
): ResolvedAccent {
  const ofPreset = { color: shades.accent, isCustom: false, shades };

  if (customAccent == null) {
    return ofPreset;
  }

  const color = normaliseHex(customAccent);

  if (color) {
    return { color, isCustom: true, shades: {} };
  }

  devWarn(
    `Invalid customAccent "${customAccent}" - expected #RGB or #RRGGBB. Falling back to preset accent.`,
  );

  return ofPreset;
}

function findFontColor(
  palette: ColorPalette,
  name: FontColor,
): ColorPalette['fontColors'][FontColor] {
  const fontColors: Partial<Record<string, ColorPalette['fontColors'][FontColor]>> =
    palette.fontColors;

  return fontColors[name] ?? palette.fontColors.default;
}

function pickRamps(palette: ColorPalette, options: ResolveColorOptions): PaletteRamps {
  const { isDark, highContrast, fontColor } = options;
  const mode = isDark ? 'dark' : 'light';
  const text = highContrast ? palette.highContrastText : findFontColor(palette, fontColor);
  const semantic = highContrast ? palette.highContrastSemantic : palette.semantic;

  return {
    text: text[mode],
    semantic: semantic[mode],
    neutrals: palette.neutrals[mode],
    chart: palette.chart[mode],
  };
}

function resolveDarkTiers({ palette, preset, accent }: SchemeSource): ModeTiers {
  const { bg, secondary, elevated, tertiary, accentLight, accentDark } = preset.dark;
  const { tint, strong } = CUSTOM_ACCENT_MIX.dark;

  return {
    background: bg,
    surface: secondary,
    surfaceElevated: elevated,
    surfaceSecondary: tertiary,
    accentLight: accent.isCustom ? darkenHex(accent.color, tint) : accentLight,
    accentDark: accent.isCustom ? lightenHex(accent.color, strong) : accentDark,
    preferredInk: palette.textInverse?.dark ?? bg,
  };
}

function resolveLightTiers({ palette, preset, accent }: SchemeSource): ModeTiers {
  const { bg, secondary, accentLight, accentDark } = preset.light;
  const { tint, strong } = CUSTOM_ACCENT_MIX.light;

  return {
    background: bg,
    surface: palette.lightSurface,
    surfaceElevated: palette.lightSurfaceElevated,
    surfaceSecondary: secondary,
    accentLight: accent.isCustom ? lightenHex(accent.color, tint) : accentLight,
    accentDark: accent.isCustom ? darkenHex(accent.color, strong) : accentDark,
    preferredInk: palette.textInverse?.light ?? palette.lightTextInverse,
  };
}

function resolveFillColors(
  accent: ResolvedAccent,
  { semantic, neutrals }: PaletteRamps,
  onFill: (fill: string) => string,
) {
  const onPrimary = accent.isCustom ? getContrastText(accent.color) : onFill(accent.color);

  return {
    primary: accent.color,
    onPrimary,
    success: semantic.success,
    successLight: semantic.successLight,
    onSuccess: onFill(semantic.success),
    warning: semantic.warning,
    warningLight: semantic.warningLight,
    onWarning: onFill(semantic.warning),
    error: semantic.error,
    errorLight: semantic.errorLight,
    onError: onFill(semantic.error),
    info: neutrals.info,
    onInfo: onFill(neutrals.info),
  };
}

/** By name: a palette made from a whole color scheme holds more than the neutrals. */
function resolveEdgeColors({ neutrals }: PaletteRamps) {
  const { border, borderLight, divider, shadow, overlay } = neutrals;

  return { border, borderLight, divider, shadow, overlay };
}

export function resolveColorScheme(
  options: ResolveColorOptions,
  palette: ColorPalette = defaultColorPalette,
): ColorScheme {
  const { isDark, fontColor, minContrast = WCAG_AA_TEXT_CONTRAST } = options;
  const preset = findPreset(palette, options.preset);
  const accent = resolveAccent(options.customAccent, isDark ? preset.dark : preset.light);
  const ramps = pickRamps(palette, options);
  const source: SchemeSource = { isDark, palette, preset, accent };
  const { preferredInk, accentLight, accentDark, ...surfaces } = isDark
    ? resolveDarkTiers(source)
    : resolveLightTiers(source);
  const onFill = (fill: string) => resolveOnColor(fill, preferredInk, minContrast);
  const { primary, onPrimary, ...feedback } = resolveFillColors(accent, ramps, onFill);
  const { textPrimary, textSecondary, textTertiary, ...accentText } = resolveReadableText({
    text: ramps.text,
    accents: { ...feedback, primary: accent.shades.accentText ?? primary },
    surfaces: { ...surfaces, accentLight },
    minContrast,
  });
  const ink = findFontColor(palette, fontColor);

  return {
    ...surfaces,
    textPrimary,
    textSecondary,
    textTertiary,
    textInverse: onPrimary,
    primary,
    ...accentText,
    primaryControl: accent.shades.accentControl ?? primary,
    primaryLight: accentLight,
    primaryDark: accentDark,
    onPrimary,
    ...feedback,
    ...resolveEdgeColors(ramps),
    ...resolveControlColors({
      ...surfaces,
      isDark,
      border: ramps.neutrals.border,
      accent: accent.color,
      minContrast,
      lightModeText: ink.light.textPrimary,
      darkModeText: ink.dark.textPrimary,
      lightModeSurface: preset.light.secondary,
    }),
    chart: ramps.chart,
  };
}

/** Pre-resolved default colors for use outside ThemeProvider (e.g. ErrorBoundary) */
export const colors = {
  light: resolveColorScheme({
    isDark: false,
    preset: THEME_PRESET.default,
    fontColor: FONT_COLOR.default,
    highContrast: false,
    customAccent: null,
  }),
  dark: resolveColorScheme({
    isDark: true,
    preset: THEME_PRESET.default,
    fontColor: FONT_COLOR.default,
    highContrast: false,
    customAccent: null,
  }),
};

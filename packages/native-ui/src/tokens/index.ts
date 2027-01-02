export {
  colors,
  resolveColorScheme,
  getContrastText,
  contrastRatio,
  resolveOnColor,
  ensureReadable,
  withAlpha,
  isValidHex,
  normaliseHex,
  WCAG_AA_TEXT_CONTRAST,
  THEME_PRESETS,
  defaultColorPalette,
} from './colors';
export type {
  ColorScheme,
  SemanticColor,
  ThemeColors,
  ThemePreset,
  BloomPreset,
  LumenPreset,
  ThemePresetConfig,
  ColorPalette,
  TextRamp,
  SemanticRamp,
  NeutralRamp,
  FontColor,
  ResolveColorOptions,
} from './colors';
export { bloomColorPalette, BLOOM_PRESETS } from './bloomPalette';
export { lumenColorPalette, LUMEN_PRESETS } from './lumenPalette';
export { textColorOf } from './textTokens';
export type { TextColorToken } from './textTokens';

export {
  typography,
  FONT_SCALE,
  buildTypography,
  compactTypography,
  resolveTypography,
  DEFAULT_TYPOGRAPHY_DENSITY,
} from './typography';
export type {
  TypographyVariant,
  FontSize,
  Typography,
  TypographyStyle,
  TypographyDensity,
} from './typography';

export {
  systemFontFamilies,
  spaceGroteskFontFamilies,
  bloomFontFamilies,
  familyForWeight,
  familiesForLocale,
} from './fonts';
export type { FontFamilies } from './fonts';

export {
  spacing,
  borderRadius,
  iconSize,
  hitSlop,
  elevation,
  duration,
  zIndex,
  opacity,
  borderWidth,
  easing,
  glowShadow,
} from './spacing';
export type {
  Spacing,
  SpacingScale,
  BorderRadius,
  BorderRadiusScale,
  DurationScale,
  IconSize,
  Elevation,
  ElevationScale,
} from './spacing';

export { MOTION_KIND, MOTION_PRESET, MOTION_PRESETS, resolveMotion, springOf } from './motion';
export type { MotionConfig, MotionKind, MotionPreset, MotionTokens, SpringShape } from './motion';

export {
  defaultSemanticTokens,
  defaultSemanticColors,
  defaultSemanticSpacing,
  defaultSemanticTypography,
} from './semantic';
export type {
  SemanticTokens,
  SemanticColorTokens,
  SemanticSpacingTokens,
  SemanticTypographyTokens,
} from './semantic';

export { getResponsiveSpacing, getBreakpoint, BREAKPOINTS } from './responsive';
export type { ResponsiveSpacing, Breakpoint } from './responsive';

import type { ColorScheme } from '../tokens/colors';
import type { Typography, TypographyDensity } from '../tokens/typography';
import type { FontFamilies } from '../tokens/fonts';
import type {
  DurationScale,
  SpacingScale,
  iconSize,
  hitSlop,
  elevation,
  zIndex,
  opacity,
  borderWidth,
  easing,
  glowShadow,
  BorderRadiusScale,
} from '../tokens/spacing';
import type { ThemePreset, BloomPreset, FontColor, LumenPreset } from '../tokens/colors';
import type { FontSize } from '../tokens/typography';
import type { MotionConfig, MotionPreset, MotionTokens } from '../tokens/motion';
import type { SemanticTokens } from '../tokens/semantic';
import type { ColorMode } from './colorMode';
import type { ThemeVariant, ThemeVariantName } from './variants';
import type { NativeUILabels } from './labels';
import type { ComponentTokens, ComponentTokenOverrides } from '../tokens/components';

export interface Theme {
  colors: ColorScheme;
  typography: Typography;
  /** Resolved font-family map (regular/medium/semiBold/bold). */
  fontFamilies: FontFamilies;
  spacing: SpacingScale;
  borderRadius: BorderRadiusScale;
  iconSize: typeof iconSize;
  hitSlop: typeof hitSlop;
  elevation: typeof elevation;
  /** Times of the shared moves, at the speed of `motion`. */
  duration: DurationScale;
  zIndex: typeof zIndex;
  opacity: typeof opacity;
  borderWidth: typeof borderWidth;
  easing: typeof easing;
  /** Speed and bounce of every move (defaults merged with `config.motion`). */
  motion: MotionTokens;
  glowShadow: typeof glowShadow;
  semantic: SemanticTokens;
  isDark: boolean;
  /** Contrast that text reaches on what is under it. */
  minTextContrast: number;
  reduceAnimations: boolean;
  fontScale: number;
  /** Resolved library strings (defaults merged with `config.labels`). */
  labels: NativeUILabels;
  /** BCP 47 locale for date and number formatting. */
  locale: string;
  /** Resolved per-component tokens (defaults merged with `config.components`). */
  components: ComponentTokens;
}

/** Configuration accepted by NativeUIProvider */
export interface NativeUIConfig {
  /**
   * Complete visual theme variant. `'default'` (Aurora) is the original look;
   * `'bloom'` is a violet, rounded, soft look; `'lumen'` is a cool, precise one
   * with deep accents, layered shadows and the font of the system. Pass a full
   * `ThemeVariant` object to ship your own, or spread `brandTheme('#7C3AED')` to
   * get one from a single color. A variant selects colours, radii,
   * elevation, type density, and default fonts together. (default: 'default')
   */
  theme?: ThemeVariantName | ThemeVariant;
  /** Color mode: 'light', 'dark', or 'system' (default: 'system') */
  colorMode?: ColorMode;
  /**
   * Accent preset. Aurora ships `'default' | 'midnight' | 'ocean' | 'forest' |
   * 'sunset' | 'rose' | 'amoled'`; Bloom ships `'violet' | 'grape' | 'coral' |
   * 'ocean'`; Lumen ships `'cobalt' | 'jade' | 'ember' | 'orchid' | 'graphite'`.
   * Defaults to the active variant's own default preset.
   */
  preset?: ThemePreset | BloomPreset | LumenPreset;
  /** Font color variant (default: 'default') */
  fontColor?: FontColor;
  /** Font size tier (default: 'default') */
  fontSize?: FontSize;
  /** Enable high-contrast mode (default: false) */
  highContrast?: boolean;
  /**
   * The character of every move in the library: a preset (`'calm'`, `'balanced'`,
   * `'lively'`), or a speed and a bounce of your own. Defaults to the motion of
   * the active variant.
   * @example
   * ```tsx
   * <NativeUIProvider config={{ motion: 'lively' }}>
   * <NativeUIProvider config={{ motion: { speed: 1.2, bounce: { pop: 0.5 } } }}>
   * ```
   */
  motion?: MotionPreset | MotionConfig;
  /** Reduce animations for accessibility (default: false) */
  reduceAnimations?: boolean;
  /**
   * Custom accent color override (hex, e.g. '#FF5733'). Changes only the accent;
   * `brandTheme` makes surfaces, text and feedback colors to go with it.
   */
  customAccent?: string | null;
  /**
   * Minimum contrast ratio enforced for text on solid fills (`colors.on*`).
   * Pass `7` for WCAG AAA. (default: `WCAG_AA_TEXT_CONTRAST`, 4.5)
   */
  minTextContrast?: number;
  /**
   * Font names per weight. Defaults to the fonts of the active variant: Space
   * Grotesk for Aurora, Outfit with Plus Jakarta Sans for Bloom, the system font
   * for Lumen. The app loads the files; a family that is not loaded falls back to
   * the system font. Pass `systemFontFamilies` to use it on purpose.
   */
  fontFamilies?: Partial<FontFamilies>;
  /**
   * Typography scale override. Accepts either:
   * - a `TypographyDensity` preset (`'compact'` - 15-pt body with larger
   *   displays, the default of every variant; `'regular'` - iOS text styles),
   * - a full pre-built `Typography` object (e.g. `compactTypography(families)`),
   * - or a builder function `(families) => Typography` that receives the
   *   resolved font families so callers can derive a scale from them.
   *
   * @example
   * ```tsx
   * // Density preset:
   * <NativeUIProvider config={{ typography: 'compact' }}>
   *
   * // Builder (lets provider supply the resolved families):
   * import { compactTypography } from '@polprog/native-ui';
   * <NativeUIProvider config={{ typography: compactTypography }}>
   * ```
   */
  typography?: TypographyDensity | Typography | ((families: FontFamilies) => Typography);
  /**
   * Overrides for strings the library renders itself (accessibility labels,
   * default captions, placeholders). Unset keys fall back to English.
   * @example
   * ```tsx
   * <NativeUIProvider config={{ labels: { close: 'Zamknij', cancel: 'Anuluj' } }}>
   * ```
   */
  labels?: Partial<NativeUILabels>;
  /**
   * BCP 47 locale for date and number formatting, e.g. `'pl-PL'`. Languages
   * with joined letters (Arabic, Persian, Urdu) also get a type scale without
   * letter spacing. (default: `'en-US'`)
   */
  locale?: string;
  /** Overrides for individual spacing steps, merged over the default scale. */
  spacing?: Partial<SpacingScale>;
  /**
   * Overrides for individual corner radii, merged over the active variant's
   * scale (e.g. `{ xl: 28 }` for rounder sheets).
   */
  borderRadius?: Partial<BorderRadiusScale>;
  /**
   * Per-component design tokens (paddings, sizes, durations, colors), merged
   * over the defaults one component at a time.
   * @example
   * ```tsx
   * <NativeUIProvider config={{ components: { bottomSheet: { radius: 28 } } }}>
   * ```
   */
  components?: ComponentTokenOverrides;
  /** Semantic token overrides - partial overrides merged with defaults */
  semanticTokens?: Partial<{
    colors: Partial<SemanticTokens['colors']>;
    spacing: Partial<SemanticTokens['spacing']>;
    typography: Partial<SemanticTokens['typography']>;
  }>;
}

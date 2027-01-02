import { normaliseHex, WCAG_AA_TEXT_CONTRAST } from '../tokens/colorUtils';
import { brandPalette } from '../tokens/brand/brandPalette';
import { devWarn } from '../utils/devWarn';
import type { NativeUIConfig } from './types';
import { resolveThemeVariant, type ThemeVariant } from './variants';
import { THEME_VARIANT } from './variantName';

/** Values of `BrandThemeOptions.contrast`. */
export const BRAND_CONTRAST = { normal: 'normal', high: 'high' } as const;

export type BrandContrast = (typeof BRAND_CONTRAST)[keyof typeof BRAND_CONTRAST];

/** Values of `BrandThemeOptions.label`. */
export const BRAND_LABEL = { auto: 'auto', white: 'white' } as const;

export type BrandLabel = (typeof BRAND_LABEL)[keyof typeof BRAND_LABEL];

export interface BrandThemeOptions {
  /** The brand color, `#RGB` or `#RRGGBB`. */
  color: string;
  /**
   * How much of the brand hue surfaces, lines and secondary text take, from 0
   * (pure gray) to 1. A gray brand gives pure grays at any value.
   * @default 0.5
   */
  tint?: number;
  /**
   * Least contrast of text: `'normal'` is 4.5:1 (WCAG AA), `'high'` is 7:1 (AAA).
   * @default 'normal'
   */
  contrast?: BrandContrast;
  /**
   * Text on the brand color. `'auto'` keeps the exact brand and picks white or
   * near-black, `'white'` deepens the brand until white is readable. Where white
   * cannot be had, like on a gray brand, it works like `'auto'`.
   * @default 'auto'
   */
  label?: BrandLabel;
  /**
   * Variant that gives the rest of the look: corners, shadows, fonts, motion and
   * how light each surface is.
   * @default 'lumen'
   */
  base?: NativeUIConfig['theme'];
}

/** Spread it into `NativeUIConfig`. */
export type BrandThemeConfig = Pick<NativeUIConfig, 'theme' | 'minTextContrast'>;

export interface BrandFill {
  /** `colors.primary` of the theme. */
  used: string;
  /** Whether `used` differs from the requested color. */
  isAdjusted: boolean;
}

export interface BrandReport {
  /** The color that was asked for, as `#RRGGBB`. */
  requested: string;
  light: BrandFill;
  dark: BrandFill;
}

const DEFAULT_TINT = 0.5;
const AAA_TEXT_CONTRAST = 7;

const MOST_REMEMBERED = 20;
const remembered = new Map<string, BrandThemeConfig>();

function isHighContrast({ contrast }: BrandThemeOptions): boolean {
  return contrast === BRAND_CONTRAST.high;
}

function buildVariant(brand: BrandThemeOptions, color: string): ThemeVariant {
  const base = resolveThemeVariant(brand.base ?? THEME_VARIANT.lumen);
  const colorPalette = brandPalette({
    color,
    tint: brand.tint ?? DEFAULT_TINT,
    textContrast: isHighContrast(brand) ? AAA_TEXT_CONTRAST : WCAG_AA_TEXT_CONTRAST,
    hasWhiteLabel: brand.label === BRAND_LABEL.white,
    base: base.colorPalette,
  });

  return { ...base, name: 'Brand', colorPalette };
}

function buildTheme(brand: BrandThemeOptions): NativeUIConfig['theme'] {
  const color = normaliseHex(brand.color);

  if (!color) {
    devWarn(
      `Invalid brand color "${brand.color}" - expected #RGB or #RRGGBB. Falling back to the base theme.`,
    );

    return brand.base ?? THEME_VARIANT.lumen;
  }

  return buildVariant(brand, color);
}

function buildConfig(brand: BrandThemeOptions): BrandThemeConfig {
  const theme = buildTheme(brand);

  return isHighContrast(brand) ? { theme, minTextContrast: AAA_TEXT_CONTRAST } : { theme };
}

/**
 * A whole light and dark theme from one brand color: accents, neutrals with a hint
 * of the brand, readable text on every surface and feedback colors that stay apart
 * from the brand.
 *
 * The same input gives the same object, so it may be called while rendering.
 *
 * @example
 * ```tsx
 * <NativeUIProvider config={{ ...brandTheme('#7C3AED'), motion: 'lively' }}>
 * ```
 */
export function brandTheme(brand: string | BrandThemeOptions): BrandThemeConfig {
  const key = JSON.stringify(brand);
  const known = remembered.get(key);

  if (known) {
    return known;
  }

  if (remembered.size === MOST_REMEMBERED) {
    remembered.clear();
  }

  const config = buildConfig(typeof brand === 'string' ? { color: brand } : brand);
  remembered.set(key, config);

  return config;
}

/**
 * Tells whether the fills of `brandTheme` are the exact brand color. A fill moves
 * only when no label is readable on it or it would vanish on the surface. For tools
 * and tests. `null` for an invalid color.
 */
export function inspectBrand(brand: string | BrandThemeOptions): BrandReport | null {
  const options = typeof brand === 'string' ? { color: brand } : brand;
  const requested = normaliseHex(options.color);

  if (!requested) {
    return null;
  }

  const [preset] = buildVariant(options, requested).colorPalette.presets;
  const report = (used = requested): BrandFill => ({ used, isAdjusted: used !== requested });

  return {
    requested,
    light: report(preset?.light.accent),
    dark: report(preset?.dark.accent),
  };
}

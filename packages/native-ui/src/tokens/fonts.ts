import { Platform } from 'react-native';

/**
 * Font family configuration. Consumers can load any custom font (for example
 * Space Grotesk via Google Fonts) and pass it in via `NativeUIProvider`.
 * If no custom family is provided, the platform system font is used.
 */
export interface FontFamilies {
  regular: string;
  medium: string;
  semiBold: string;
  bold: string;
  /**
   * Optional separate family for display text. When present, the typography
   * scale routes display, heading, title, and numeric variants through it
   * while body and label text keep the base family. When omitted, every
   * variant uses the base family, so single-family presets are unchanged.
   */
  display?: {
    regular: string;
    medium: string;
    semiBold: string;
    bold: string;
  };
}

/** Weights of the type scales, named like the families they use. */
export const FONT_WEIGHT = {
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
} as const;

export type FontWeight = (typeof FONT_WEIGHT)[keyof typeof FONT_WEIGHT];

export const FONT_ROLE = { text: 'text', display: 'display' } as const;

export type FontRole = (typeof FONT_ROLE)[keyof typeof FONT_ROLE];

/** A family and the weight it is made for. The two always change together. */
export interface FontFace {
  fontFamily: string;
  fontWeight: FontWeight;
}

const SYSTEM_FAMILY = 'System';
const ANDROID_FAMILY = 'Roboto';

/**
 * With a named family React Native draws only two weights on Android, so 500
 * and 600 have to name the medium face.
 */
const ANDROID_MEDIUM_FAMILY = 'sans-serif-medium';

function systemFamily(android: string): string {
  return Platform.select<string>({ android, default: SYSTEM_FAMILY });
}

/** Platform system font fallback (safe default - no asset loading required). */
export const systemFontFamilies: FontFamilies = {
  regular: systemFamily(ANDROID_FAMILY),
  medium: systemFamily(ANDROID_MEDIUM_FAMILY),
  semiBold: systemFamily(ANDROID_MEDIUM_FAMILY),
  bold: systemFamily(ANDROID_FAMILY),
};

/** Space Grotesk preset - requires the Space Grotesk family to be loaded by the consumer. */
export const spaceGroteskFontFamilies: FontFamilies = {
  regular: 'SpaceGrotesk_400Regular',
  medium: 'SpaceGrotesk_500Medium',
  semiBold: 'SpaceGrotesk_600SemiBold',
  bold: 'SpaceGrotesk_700Bold',
};

/**
 * Bloom preset - Outfit for display/headings, Plus Jakarta Sans for body.
 * Consumers load both families themselves, e.g. via
 * `@expo-google-fonts/outfit` and `@expo-google-fonts/plus-jakarta-sans`.
 */
export const bloomFontFamilies: FontFamilies = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semiBold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  display: {
    regular: 'Outfit_400Regular',
    medium: 'Outfit_500Medium',
    semiBold: 'Outfit_600SemiBold',
    bold: 'Outfit_700Bold',
  },
};

/**
 * Weight → family lookup used when building typography variants. Pass
 * `role: 'display'` to prefer the optional `display` family; it falls back to
 * the base family when no display family is configured.
 */
export function familyForWeight(
  families: FontFamilies,
  weight: FontWeight,
  role: FontRole = FONT_ROLE.text,
): string {
  const group = role === FONT_ROLE.display && families.display ? families.display : families;

  switch (weight) {
    case FONT_WEIGHT.bold:
      return group.bold;
    case FONT_WEIGHT.semiBold:
      return group.semiBold;
    case FONT_WEIGHT.medium:
      return group.medium;
    case FONT_WEIGHT.regular:
      return group.regular;
  }
}

export function fontFaces(families: FontFamilies): Record<keyof typeof FONT_WEIGHT, FontFace> {
  const face = (fontWeight: FontWeight): FontFace => ({
    fontFamily: familyForWeight(families, fontWeight),
    fontWeight,
  });

  return {
    regular: face(FONT_WEIGHT.regular),
    medium: face(FONT_WEIGHT.medium),
    semiBold: face(FONT_WEIGHT.semiBold),
    bold: face(FONT_WEIGHT.bold),
  };
}

/** Space Grotesk has no glyphs for these. */
const NON_LATIN_LANGUAGES = new Set([
  'zh',
  'ja',
  'ko',
  'ar',
  'he',
  'th',
  'hi',
  'ur',
  'bn',
  'ta',
  'te',
  'fa',
  'my',
  'km',
  'si',
]);

/**
 * Resolve the appropriate {@link FontFamilies} for a given locale.
 *
 * @param locale BCP-47 language tag (e.g. `'pl'`, `'ja'`, `'zh-CN'`).
 * @param preferred Latin-script preset (defaults to Space Grotesk).
 * @returns `systemFontFamilies` for non-Latin locales, otherwise `preferred`.
 *
 * @example
 * ```tsx
 * <NativeUIProvider config={{ fontFamilies: familiesForLocale(i18n.language) }}>
 *   <App />
 * </NativeUIProvider>
 * ```
 */
export function familiesForLocale(
  locale: string | undefined,
  preferred: FontFamilies = spaceGroteskFontFamilies,
): FontFamilies {
  if (!locale) {
    return preferred;
  }

  const [language = ''] = locale.toLowerCase().split('-');

  return NON_LATIN_LANGUAGES.has(language) ? systemFontFamilies : preferred;
}

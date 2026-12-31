import { create } from 'storybook/theming/create';
import type { ThemeVars } from 'storybook/theming';
import { SCHEME, type Scheme } from '../shared/scheme';
import { BRAND, BRAND_FONTS, type BrandPalette } from './brand';

function themeFor(scheme: Scheme): ThemeVars {
  const palette: BrandPalette = BRAND[scheme];

  return create({
    base: scheme,
    brandTitle: 'native-ui',
    brandUrl: '/',
    brandTarget: '_self',
    brandImage: scheme === SCHEME.dark ? './brand/logo-full-dark.svg' : './brand/logo-full.svg',
    fontBase: BRAND_FONTS.base,
    fontCode: BRAND_FONTS.code,
    colorPrimary: palette.primary,
    colorSecondary: palette.primary,
    appBg: palette.appBg,
    appContentBg: palette.contentBg,
    appPreviewBg: palette.previewBg,
    appBorderColor: palette.border,
    appBorderRadius: 10,
    textColor: palette.text,
    textInverseColor: palette.textInverse,
    textMutedColor: palette.textMuted,
    barTextColor: palette.textMuted,
    barSelectedColor: palette.primary,
    barHoverColor: palette.primary,
    barBg: palette.barBg,
    inputBg: palette.inputBg,
    inputBorder: palette.inputBorder,
    inputTextColor: palette.text,
    inputBorderRadius: 8,
    booleanBg: palette.booleanBg,
    booleanSelectedBg: palette.booleanSelectedBg,
    buttonBg: palette.buttonBg,
    buttonBorder: palette.inputBorder,
  });
}

export const CHROME_THEMES: Record<Scheme, ThemeVars> = {
  light: themeFor(SCHEME.light),
  dark: themeFor(SCHEME.dark),
};

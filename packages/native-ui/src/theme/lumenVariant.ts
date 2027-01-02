import { TRACK_LOOK } from '../tokens/components/track';
import { systemFontFamilies } from '../tokens/fonts';
import { lumenColorPalette } from '../tokens/lumenPalette';
import { MOTION_PRESETS } from '../tokens/motion';
import { layeredShadow } from '../tokens/shadows';
import { elevation, type BorderRadiusScale, type ElevationScale } from '../tokens/spacing';
import { TYPOGRAPHY_DENSITY } from '../tokens/typography';
import { THEME_VARIANT } from './variantName';
import type { ThemeVariant } from './themeVariant';

const lumenBorderRadius: BorderRadiusScale = {
  xs: 6,
  sm: 10,
  md: 13,
  lg: 18,
  xl: 28,
  '2xl': 36,
  full: 9999,
};

const LIGHT_SHADOW = '#121721';

const lumenElevationLight: ElevationScale = {
  none: elevation.none,
  xs: layeredShadow(LIGHT_SHADOW, [{ y: 1, blur: 2, opacity: 0.06 }]),
  sm: layeredShadow(LIGHT_SHADOW, [
    { y: 1, blur: 2, opacity: 0.07 },
    { y: 2, blur: 6, opacity: 0.05 },
  ]),
  md: layeredShadow(LIGHT_SHADOW, [
    { y: 1, blur: 2, opacity: 0.06 },
    { y: 6, blur: 16, spread: -2, opacity: 0.09 },
  ]),
  lg: layeredShadow(LIGHT_SHADOW, [
    { y: 2, blur: 5, opacity: 0.06 },
    { y: 14, blur: 32, spread: -6, opacity: 0.18 },
  ]),
  xl: layeredShadow(LIGHT_SHADOW, [
    { y: 4, blur: 10, opacity: 0.06 },
    { y: 28, blur: 64, spread: -12, opacity: 0.28 },
  ]),
};

const DARK_SHADOW = '#000000';

/** Black on black does not show, so in dark mode light on the upper edge lifts a surface. */
const RIM = { y: 1, blur: 0, color: '#FFFFFF', opacity: 0.07, inset: true } as const;

const lumenElevationDark: ElevationScale = {
  none: elevation.none,
  xs: layeredShadow(DARK_SHADOW, [{ y: 1, blur: 2, opacity: 0.4 }]),
  sm: layeredShadow(DARK_SHADOW, [RIM, { y: 1, blur: 3, opacity: 0.45 }]),
  md: layeredShadow(DARK_SHADOW, [RIM, { y: 6, blur: 18, spread: -2, opacity: 0.5 }]),
  lg: layeredShadow(DARK_SHADOW, [RIM, { y: 14, blur: 36, spread: -6, opacity: 0.6 }]),
  xl: layeredShadow(DARK_SHADOW, [RIM, { y: 28, blur: 72, spread: -12, opacity: 0.7 }]),
};

/** Works without loading a font file. */
export const lumenThemeVariant: ThemeVariant = {
  id: THEME_VARIANT.lumen,
  name: 'Lumen',
  colorPalette: lumenColorPalette,
  borderRadius: lumenBorderRadius,
  elevation: { light: lumenElevationLight, dark: lumenElevationDark },
  typographyDensity: TYPOGRAPHY_DENSITY.compact,
  fontFamilies: systemFontFamilies,
  motion: MOTION_PRESETS.balanced,
  components: {
    button: { sheenOpacity: 0.22 },
    slider: { track: TRACK_LOOK.soft, trackHeight: 6 },
    progressBar: { track: TRACK_LOOK.soft },
  },
};

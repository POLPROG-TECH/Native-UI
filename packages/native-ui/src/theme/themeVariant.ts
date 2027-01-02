import type { ColorPalette } from '../tokens/colors';
import type { ComponentTokenOverrides } from '../tokens/components';
import type { FontFamilies } from '../tokens/fonts';
import type { MotionTokens } from '../tokens/motion';
import type { BorderRadiusScale, ElevationScale } from '../tokens/spacing';
import type { TypographyDensity } from '../tokens/typography';
import type { ThemeVariantName } from './variantName';

/**
 * A complete visual identity. Where `preset`/`colorMode` only swap accents,
 * a variant bundles the whole look - colour foundation, corner radii,
 * elevation, type density, and default fonts - behind a single name. The
 * `NativeUIProvider` resolves one into the `Theme` object, so every component
 * restyles without any component-level changes.
 */
export interface ThemeVariant {
  /** Stable identifier used by the registry and `config.theme`. */
  id: ThemeVariantName;
  /** friendly label, e.g. for a theme switcher. */
  name: string;
  /** Colour foundation resolved per mode and preset. */
  colorPalette: ColorPalette;
  /** Corner-radius scale applied across components. */
  borderRadius: BorderRadiusScale;
  /** Shadow presets; the provider picks one by colour mode. */
  elevation: { light: ElevationScale; dark: ElevationScale };
  /** Default typography density when the consumer doesn't override it. */
  typographyDensity: TypographyDensity;
  /** Default font families for the variant (still overridable via config). */
  fontFamilies: FontFamilies;
  /** How everything moves. `NativeUIConfig.motion` adjusts it. @default the balanced preset */
  motion?: MotionTokens;
  /** Component tokens that belong to the look. The app's own overrides win. */
  components?: ComponentTokenOverrides;
}

import { ensureReadable, lightenHex } from './colorUtils';

/** WCAG 1.4.11. */
export const NON_TEXT_CONTRAST = 3;

const SELECTED_LIFT_DARK = 0.12;

export function readableGlyph(color: string, fill: string): string {
  return ensureReadable(color, [fill], NON_TEXT_CONTRAST);
}

export interface ControlColorInputs {
  isDark: boolean;
  border: string;
  accent: string;
  /** For text on the inverse surface. */
  minContrast: number;
  background: string;
  surface: string;
  surfaceElevated: string;
  surfaceSecondary: string;
  lightModeText: string;
  darkModeText: string;
  lightModeSurface: string;
}

export interface ControlColors {
  controlTrack: string;
  controlThumb: string;
  controlBorder: string;
  surfaceSelected: string;
  inverseSurface: string;
  onInverseSurface: string;
  inversePrimaryText: string;
}

export function resolveControlColors(input: ControlColorInputs): ControlColors {
  const surfaces = [input.background, input.surface, input.surfaceElevated];
  const inverseSurface = input.isDark ? input.lightModeSurface : input.lightModeText;
  const inverseInk = input.isDark ? input.lightModeText : input.darkModeText;

  return {
    controlTrack: ensureReadable(input.border, surfaces, NON_TEXT_CONTRAST),
    controlThumb: input.isDark ? input.darkModeText : input.surfaceElevated,
    controlBorder: ensureReadable(
      input.border,
      [...surfaces, input.surfaceSecondary],
      NON_TEXT_CONTRAST,
    ),
    surfaceSelected: input.isDark
      ? lightenHex(input.surfaceSecondary, SELECTED_LIFT_DARK)
      : input.surfaceElevated,
    inverseSurface,
    onInverseSurface: ensureReadable(inverseInk, [inverseSurface], input.minContrast),
    inversePrimaryText: ensureReadable(input.accent, [inverseSurface], input.minContrast),
  };
}

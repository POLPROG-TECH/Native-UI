import { StyleSheet, type ViewStyle } from 'react-native';
import { platformShadow, type ShadowSpec } from './shadows';

/**
 * Spacing scale - 4-pt base grid, aligned to native iOS / Material conventions.
 * `smPlus` (12) and `mdPlus` (20) fill the steps components use most between
 * `sm`/`md` and `md`/`lg`, so those values no longer need literal numbers.
 */
export const spacing = {
  '2xs': 2,
  xs: 4,
  sm: 8,
  smPlus: 12,
  md: 16,
  mdPlus: 20,
  lg: 24,
  xl: 32,
  '2xl': 40,
  '3xl': 56,
} as const;

export const borderRadius = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  '2xl': 32,
  full: 9999,
} as const;

export const iconSize = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
} as const;

/** Minimum touch target sizes per platform guidelines */
export const hitSlop = {
  ios: { top: 8, bottom: 8, left: 8, right: 8 },
  android: { top: 10, bottom: 10, left: 10, right: 10 },
} as const;

function blackShadow(spec: Omit<ShadowSpec, 'color'>): ViewStyle {
  return platformShadow({ color: '#000000', ...spec });
}

const shadowPresets = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  xs: blackShadow({ y: 1, radius: 2, opacity: 0.02, androidElevation: 1 }),
  sm: blackShadow({ y: 1, radius: 3, opacity: 0.04, androidElevation: 1 }),
  md: blackShadow({ y: 2, radius: 8, opacity: 0.06, androidElevation: 2 }),
  lg: blackShadow({ y: 4, radius: 16, opacity: 0.1, androidElevation: 4 }),
  xl: blackShadow({ y: 8, radius: 24, opacity: 0.12, androidElevation: 6 }),
} satisfies Record<string, ViewStyle>;

/** Elevation token keys, from flat (`none`) to most pronounced (`xl`). */
export type Elevation = keyof typeof shadowPresets;

export const elevation: ElevationScale = shadowPresets;

/** Color-parameterized glow shadow (accent glow effect) */
export function glowShadow(color: string): ViewStyle {
  return platformShadow({ color, y: 0, radius: 12, opacity: 0.3, androidElevation: 4 });
}

export const duration = {
  instant: 100,
  fast: 200,
  normal: 300,
  slow: 500,
} as const;

export type DurationScale = Record<keyof typeof duration, number>;

export const zIndex = {
  base: 0,
  card: 1,
  stickyHeader: 10,
  overlay: 50,
  modal: 100,
  toast: 200,
} as const;

export const opacity = {
  disabled: 0.5,
  pressed: 0.8,
  inactive: 0.7,
  overlay: 0.5,
  overlayDark: 0.7,
} as const;

export const borderWidth = {
  none: 0,
  hairline: StyleSheet.hairlineWidth,
  thin: 1,
  thick: 2,
} as const;

/** Easing presets (cubic bezier values for Reanimated) */
export const easing = {
  standard: [0.4, 0.0, 0.2, 1] as const,
  decelerate: [0.0, 0.0, 0.2, 1] as const,
  accelerate: [0.4, 0.0, 1, 1] as const,
  /** Fast start and soft landing: whatever enters, leaves or answers a touch. */
  out: [0.23, 1, 0.32, 1] as const,
  /** Whatever moves from one place on the screen to another. */
  inOut: [0.77, 0, 0.175, 1] as const,
  /** Bottom sheets. */
  sheet: [0.32, 0.72, 0, 1] as const,
} as const;

export type Spacing = keyof typeof spacing;
/**
 * Structural spacing scale with plain `number` values, so apps can override
 * individual steps via `NativeUIConfig.spacing` while satisfying `Theme`.
 */
export type SpacingScale = Record<Spacing, number>;
export type BorderRadius = keyof typeof borderRadius;
export type IconSize = keyof typeof iconSize;

/**
 * Structural corner-radius scale. Matches the keys of {@link borderRadius} but
 * with plain `number` values, so a theme variant can ship a different scale
 * (e.g. Bloom's rounder corners) while still satisfying the `Theme` contract.
 */
export type BorderRadiusScale = Record<BorderRadius, number>;

/**
 * Structural elevation scale: the shadow/elevation presets keyed by
 * {@link Elevation}. A theme variant can ship its own map (e.g. Bloom's
 * violet-tinted shadows) while still satisfying the `Theme` contract.
 */
export type ElevationScale = Record<Elevation, ViewStyle>;

import type { MotionTokens } from '../motion';
import { typedKeys } from '../../utils/typedKeys';
import type { BorderRadiusScale, DurationScale, SpacingScale } from '../spacing';

/** Scales the component token builders derive their defaults from. */
export interface ComponentTokenContext {
  spacing: SpacingScale;
  borderRadius: BorderRadiusScale;
  /** Times at normal speed. `motion.speed` divides them, so leave it out with `theme.duration`. */
  duration: DurationScale;
  /** @default the motion of the default theme */
  motion?: MotionTokens;
}

/** Each component's tokens may be overridden partially and independently. */
export type TokenGroupOverrides<T> = { [K in keyof T]?: Partial<T[K]> };

export function mergeTokenGroup<T extends { [K in keyof T]: object }>(
  base: T,
  overrides?: TokenGroupOverrides<T>,
): T {
  if (!overrides) {
    return base;
  }

  const merged: T = { ...base };
  for (const key of typedKeys(overrides)) {
    const patch = overrides[key];

    if (patch) {
      merged[key] = { ...base[key], ...patch };
    }
  }

  return merged;
}

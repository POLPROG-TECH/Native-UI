import { useTheme } from '@polprog/native-ui';

/** An entering or layout animation, or nothing when the theme asks for less motion. */
export function useAllowedMotion<Animation>(animation: Animation): Animation | undefined {
  const { reduceAnimations } = useTheme();

  return reduceAnimations ? undefined : animation;
}

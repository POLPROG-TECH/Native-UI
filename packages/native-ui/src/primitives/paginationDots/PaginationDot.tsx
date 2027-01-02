import Animated, { interpolateColor, useAnimatedStyle } from 'react-native-reanimated';
import { useTransition } from '../../hooks/useTransition';
import type { Theme } from '../../theme/types';
import { MOTION_KIND } from '../../tokens/motion';

export interface DotAppearance {
  dotWidth: number;
  activeWidth: number;
  height: number;
  color: string;
  activeColor: string;
  durationMs: number;
  animated: boolean;
}

export interface DotAppearanceOverrides {
  dotWidth?: number;
  activeWidth?: number;
  height?: number;
  color?: string;
  activeColor?: string;
  animated?: boolean;
}

export function resolveDotAppearance(
  theme: Theme,
  overrides: DotAppearanceOverrides,
): DotAppearance {
  const tokens = theme.components.paginationDots;

  return {
    dotWidth: overrides.dotWidth ?? tokens.dotWidth,
    activeWidth: overrides.activeWidth ?? tokens.activeWidth,
    height: overrides.height ?? tokens.height,
    color: overrides.color ?? theme.colors.border,
    activeColor: overrides.activeColor ?? theme.colors.primaryControl,
    durationMs: tokens.durationMs,
    animated: (overrides.animated ?? true) && !theme.reduceAnimations,
  };
}

export interface PaginationDotProps {
  isActive: boolean;
  appearance: DotAppearance;
}

export function PaginationDot({ isActive, appearance }: PaginationDotProps) {
  const { dotWidth, activeWidth, height, color, activeColor } = appearance;
  const progress = useTransition(isActive ? 1 : 0, {
    durationMs: appearance.animated ? appearance.durationMs : 0,
    spring: MOTION_KIND.slide,
  });
  const animatedStyle = useAnimatedStyle(
    () => ({
      width: Math.max(0, dotWidth + (activeWidth - dotWidth) * progress.get()),
      backgroundColor: interpolateColor(progress.get(), [0, 1], [color, activeColor]),
    }),
    [dotWidth, activeWidth, color, activeColor, progress],
  );

  return (
    <Animated.View
      style={[
        {
          height,
          borderRadius: height / 2,
          backgroundColor: isActive ? activeColor : color,
        },
        animatedStyle,
      ]}
    />
  );
}

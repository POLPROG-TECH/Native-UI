import { useEffect } from 'react';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import type { Theme } from '../../theme/types';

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
    activeColor: overrides.activeColor ?? theme.colors.primary,
    durationMs: tokens.durationMs,
    animated: (overrides.animated ?? true) && !theme.reduceAnimations,
  };
}

function useDotProgress(isActive: boolean, appearance: DotAppearance) {
  const { animated, durationMs } = appearance;
  const progress = useSharedValue(isActive ? 1 : 0);

  useEffect(() => {
    const target = isActive ? 1 : 0;
    progress.set(animated ? withTiming(target, { duration: durationMs }) : target);
  }, [isActive, animated, durationMs, progress]);

  return progress;
}

export interface PaginationDotProps {
  isActive: boolean;
  appearance: DotAppearance;
}

export function PaginationDot({ isActive, appearance }: PaginationDotProps) {
  const { dotWidth, activeWidth, height } = appearance;
  const progress = useDotProgress(isActive, appearance);
  const animatedStyle = useAnimatedStyle(() => ({
    width: dotWidth + (activeWidth - dotWidth) * progress.get(),
  }));

  return (
    <Animated.View
      style={[
        {
          height,
          borderRadius: height / 2,
          backgroundColor: isActive ? appearance.activeColor : appearance.color,
        },
        animatedStyle,
      ]}
    />
  );
}

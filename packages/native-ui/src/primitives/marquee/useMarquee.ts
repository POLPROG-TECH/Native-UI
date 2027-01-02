import { useCallback, useEffect, useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../../theme';
import { isRightToLeft } from '../../utils/rightToLeft';
import { planMarqueeScroll, shouldMarqueeScroll, type MarqueeScrollPlan } from '../marqueeMotion';

/** A browser reports whole points, so the text can be up to half a point wider than it says. */
const ROUNDING_SPARE = 1;

export interface MarqueeOptions {
  speed?: number;
  pauseDuration?: number;
  gap?: number;
  overflowTolerance?: number;
}

interface MarqueeScrollOptions {
  enabled: boolean;
  overflow: number;
  gap: number;
  speed: number;
  pauseDuration: number;
}

function useMarqueeMeasurements() {
  const [containerWidth, setContainerWidth] = useState(0);
  const [textWidth, setTextWidth] = useState(0);

  const onContainerLayout = useCallback((event: LayoutChangeEvent) => {
    setContainerWidth(event.nativeEvent.layout.width);
  }, []);

  const onMeasureLayout = useCallback((event: LayoutChangeEvent) => {
    setTextWidth(event.nativeEvent.layout.width);
  }, []);

  return { containerWidth, textWidth, onContainerLayout, onMeasureLayout };
}

function buildMarqueeLoop(plan: MarqueeScrollPlan, pauseDuration: number) {
  const scrollTo = (offset: number) =>
    withTiming(offset, { duration: plan.durationMs, easing: Easing.linear });
  const end = isRightToLeft() ? plan.distance : -plan.distance;

  return withRepeat(
    withSequence(withDelay(pauseDuration, scrollTo(end)), withDelay(pauseDuration, scrollTo(0))),
    -1,
  );
}

function useMarqueeScroll({ enabled, overflow, gap, speed, pauseDuration }: MarqueeScrollOptions) {
  const translateX = useSharedValue(0);

  useEffect(() => {
    translateX.set(0);

    if (!enabled) {
      return;
    }

    translateX.set(buildMarqueeLoop(planMarqueeScroll(overflow, gap, speed), pauseDuration));
  }, [enabled, overflow, speed, pauseDuration, gap, translateX]);

  return useAnimatedStyle(
    () => ({
      transform: [{ translateX: translateX.get() }],
    }),
    [translateX],
  );
}

export function useMarquee(options: MarqueeOptions) {
  const { reduceAnimations, components } = useTheme();
  const tokens = components.marqueeText;
  const measurements = useMarqueeMeasurements();
  const { textWidth, containerWidth } = measurements;
  const overflowTolerance = options.overflowTolerance ?? tokens.overflowTolerance;
  const shouldScroll =
    !reduceAnimations && shouldMarqueeScroll(textWidth, containerWidth, overflowTolerance);
  const animatedStyle = useMarqueeScroll({
    enabled: shouldScroll,
    overflow: textWidth - containerWidth,
    gap: options.gap ?? tokens.gap,
    speed: options.speed ?? tokens.speed,
    pauseDuration: options.pauseDuration ?? tokens.pauseDurationMs,
  });

  /* React Native Web caps a one-line text at its container and cuts it there. */
  const fullWidth = textWidth + ROUNDING_SPARE;

  return {
    ...measurements,
    shouldScroll,
    scrollStyle: [animatedStyle, { width: fullWidth, maxWidth: fullWidth }],
  };
}

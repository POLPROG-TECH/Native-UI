import { useCallback } from 'react';
import type { AccessibilityActionEvent } from 'react-native';
import { SLIDER_DIRECTION, nudgeValue, type NudgeContext } from './sliderMath';

export const ADJUST_ACTIONS = { increment: 'increment', decrement: 'decrement' } as const;

export const ADJUST_ACCESSIBILITY_ACTIONS = [
  { name: ADJUST_ACTIONS.increment },
  { name: ADJUST_ACTIONS.decrement },
];

export interface SliderAdjustOptions extends NudgeContext {
  onValueChange: (value: number) => void;
  onSlidingComplete: ((value: number) => void) | undefined;
}

export function useSliderAdjust(options: SliderAdjustOptions) {
  const { value, range, continuousStepRatio, onValueChange, onSlidingComplete } = options;

  return useCallback(
    (event: AccessibilityActionEvent) => {
      const up = event.nativeEvent.actionName === ADJUST_ACTIONS.increment;
      const direction = up ? SLIDER_DIRECTION.up : SLIDER_DIRECTION.down;
      const next = nudgeValue(direction, { value, range, continuousStepRatio });

      if (next === value) {
        return;
      }

      onValueChange(next);
      onSlidingComplete?.(next);
    },
    [value, range, continuousStepRatio, onValueChange, onSlidingComplete],
  );
}

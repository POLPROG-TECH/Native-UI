import { useCallback } from 'react';
import { I18nManager } from 'react-native';
import { isWeb } from '../../utils/platform';
import { valueForKey } from './sliderKeys';
import type { SliderAdjustOptions } from './useSliderAdjust';

export interface SliderKeyEvent {
  nativeEvent: { key: string };
  preventDefault: () => void;
}

export function useSliderKeyboard(options: SliderAdjustOptions, disabled: boolean) {
  const { value, range, continuousStepRatio, onValueChange, onSlidingComplete } = options;
  const onKeyDown = useCallback(
    (event: SliderKeyEvent) => {
      const context = { value, range, continuousStepRatio, isRTL: I18nManager.isRTL };
      const next = valueForKey(event.nativeEvent.key, context);

      if (next === null) {
        return;
      }

      event.preventDefault();

      if (next === value) {
        return;
      }

      onValueChange(next);
      onSlidingComplete?.(next);
    },
    [value, range, continuousStepRatio, onValueChange, onSlidingComplete],
  );

  return isWeb() && !disabled ? { onKeyDown } : {};
}

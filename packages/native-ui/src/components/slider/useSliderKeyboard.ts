import { useCallback } from 'react';
import type { KeyDownEvent } from '../../utils/keyDownEvent';
import { isWeb } from '../../utils/platform';
import { isRightToLeft } from '../../utils/rightToLeft';
import { valueForKey } from './sliderKeys';
import type { SliderAdjustOptions } from './useSliderAdjust';

export function useSliderKeyboard(options: SliderAdjustOptions, disabled: boolean) {
  const { value, range, continuousStepRatio, onValueChange, onSlidingComplete } = options;
  const onKeyDown = useCallback(
    (event: KeyDownEvent) => {
      const context = { value, range, continuousStepRatio, isRTL: isRightToLeft() };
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

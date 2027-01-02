import { useMemo, useState } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { DragArea } from '../gestures/DragArea';
import { useFocusRing } from '../hooks/useFocusRing';
import { useTheme } from '../theme';
import { accessibilityValueProps } from '../utils/accessibilityValueProps';
import { descriptionProps, type DescribedControlProps } from './field/fieldAccessibility';
import {
  fractionOf,
  readableValue,
  sliderAccessibilityValue,
  sliderWebValue,
  type SliderRange,
} from './slider/sliderMath';
import { buildRowStyle } from './slider/sliderStyles';
import { SliderVisual } from './slider/SliderVisual';
import { ADJUST_ACCESSIBILITY_ACTIONS, useSliderAdjust } from './slider/useSliderAdjust';
import { useSliderDrag } from './slider/useSliderDrag';
import { useSliderKeyboard } from './slider/useSliderKeyboard';
import { SLIDER_EVENT, type SliderMessage } from './slider/sliderMessages';
import { useSliderPlace } from './slider/useSliderPlace';
import { getHaptics, type HapticsInterface } from '../utils/haptics';
import { accessibilityStateProps } from '../utils/accessibilityStateProps';

export interface SliderProps extends DescribedControlProps {
  value: number;
  /** Called while dragging and for every accessibility adjustment. */
  onValueChange: (value: number) => void;
  /** Called once when the finger lifts or an accessibility adjustment ends. */
  onSlidingComplete?: (value: number) => void;
  /** @default 0 */
  minimumValue?: number;
  /** @default 1 */
  maximumValue?: number;
  /** Granularity of the value; 0 makes the slider continuous. @default 0 */
  step?: number;
  /** @default false */
  disabled?: boolean;
  /** Accessible name of the slider (e.g. "Volume"). */
  accessibilityLabel: string;
  /** Spoken and shown form of the value (e.g. `(v) => `${v}%``). @default the value, rounded when there is no `step` */
  formatValue?: (value: number) => string;
  /** Shows the value above the thumb while a finger holds it. @default false */
  showValue?: boolean;
  /** Played at every step while a finger drags, or `false`. @default 'selection' */
  haptic?: keyof HapticsInterface | false;
  /** Fill of the selected range. @default theme.components.slider.fillColor ?? colors.primaryControl */
  color?: string;
  style?: StyleProp<ViewStyle>;
  /** Test ID of the row; the thumb receives `{testID}-thumb`. */
  testID?: string;
}

function useSliderRange({ minimumValue = 0, maximumValue = 1, step = 0 }: SliderProps) {
  return useMemo<SliderRange>(
    () => ({ min: minimumValue, max: maximumValue, step }),
    [minimumValue, maximumValue, step],
  );
}

function useSliderMessages(props: SliderProps, range: SliderRange) {
  const [isHeld, setHeld] = useState(false);
  const { onValueChange, onSlidingComplete, haptic = 'selection' } = props;
  const change = (next: number) => {
    if (haptic && range.step > 0) {
      getHaptics()[haptic]();
    }

    onValueChange(next);
  };

  const onMessage = (message: SliderMessage) => {
    switch (message.event) {
      case SLIDER_EVENT.held:
      case SLIDER_EVENT.released:
        setHeld(message.event === SLIDER_EVENT.held);
        break;
      case SLIDER_EVENT.changed:
        change(message.value);
        break;
      case SLIDER_EVENT.completed:
        onSlidingComplete?.(message.value);
        break;
    }
  };

  return { isHeld, onMessage };
}

function useSliderHandlers(props: SliderProps, range: SliderRange) {
  const { value, disabled = false, onValueChange, onSlidingComplete } = props;
  const { continuousStepRatio } = useTheme().components.slider;
  const { isHeld, onMessage } = useSliderMessages(props, range);
  const place = useSliderPlace(fractionOf(value, range), isHeld);
  const adjustOptions = { value, range, continuousStepRatio, onValueChange, onSlidingComplete };

  return {
    plan: useSliderDrag(place, { value, range, disabled, onMessage }),
    visual: { place, isHeld },
    adjust: useSliderAdjust(adjustOptions),
    keyboard: useSliderKeyboard(adjustOptions, disabled),
  };
}

function valueTextOf({ formatValue }: SliderProps, range: SliderRange) {
  return formatValue ?? ((value: number) => readableValue(value, range));
}

interface SliderSemantics {
  range: SliderRange;
  formatValue: (value: number) => string;
}

function sliderAccessibilityProps(props: SliderProps, { range, formatValue }: SliderSemantics) {
  const { value, disabled = false } = props;

  return {
    accessible: true,
    focusable: !disabled,
    accessibilityLabel: props.accessibilityLabel,
    ...descriptionProps(props),
    ...accessibilityValueProps(
      sliderAccessibilityValue(value, range, formatValue),
      sliderWebValue(value, range, formatValue),
    ),
    ...accessibilityStateProps('adjustable', { disabled }),
    accessibilityActions: disabled ? undefined : ADJUST_ACCESSIBILITY_ACTIONS,
  };
}

/**
 * Picks a number from a range by dragging a thumb along a track. Screen
 * readers adjust it with the increment and decrement gestures (swipe up or
 * down in VoiceOver, volume keys in TalkBack). On web it takes keyboard
 * focus and answers to the arrow, Home and End keys. Dimensions and colors
 * come from `theme.components.slider`.
 *
 * @example
 * ```tsx
 * <Slider
 *   accessibilityLabel="Volume"
 *   value={volume}
 *   onValueChange={setVolume}
 *   maximumValue={100}
 *   step={5}
 *   formatValue={(v) => `${v}%`}
 * />
 * ```
 */
export function Slider(props: SliderProps) {
  const { value, disabled = false } = props;
  const theme = useTheme();
  const range = useSliderRange(props);
  const { plan, visual, adjust, keyboard } = useSliderHandlers(props, range);
  const { focusProps, focusRingStyle } = useFocusRing();
  const formatValue = valueTextOf(props, range);

  return (
    <DragArea
      plan={plan}
      testID={props.testID}
      onLayout={(event) => visual.place.width.set(event.nativeEvent.layout.width)}
      {...focusProps}
      {...keyboard}
      {...sliderAccessibilityProps(props, { range, formatValue })}
      onAccessibilityAction={adjust}
      needsOffscreenAlphaCompositing={disabled}
      style={[buildRowStyle(theme, disabled, props.style), focusRingStyle]}
    >
      <SliderVisual
        fraction={fractionOf(value, range)}
        {...visual}
        color={props.color}
        valueText={props.showValue ? formatValue(value) : undefined}
        thumbTestID={props.testID ? `${props.testID}-thumb` : undefined}
      />
    </DragArea>
  );
}

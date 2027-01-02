import { useEffect, useRef } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { useTheme } from '../theme';
import type { Theme } from '../theme/types';
import { announceOnIOS } from '../utils/announce';
import { getHaptics, type HapticsInterface } from '../utils/haptics';
import type { DescribedControlProps } from './field/fieldAccessibility';
import { StepperButton } from './stepper/StepperButton';
import { useValueRoll } from './stepper/useValueRoll';
import {
  STEP_DIRECTION,
  canStep,
  stepValue,
  type StepDirection,
  type StepperBounds,
} from './stepper/stepperValue';

export interface StepperProps extends DescribedControlProps {
  value: number;
  onChange: (value: number) => void;
  /** @default 0 */
  min?: number;
  /** @default Number.MAX_SAFE_INTEGER */
  max?: number;
  /** @default 1 */
  step?: number;
  /** @default false */
  disabled?: boolean;
  /** What is being counted (e.g. "Guests"); read together with the value. */
  accessibilityLabel: string;
  /** Displayed and spoken form of the value. @default String */
  formatValue?: (value: number) => string;
  /** @default labels.increase from `NativeUIConfig.labels`, then `accessibilityLabel` */
  increaseAccessibilityLabel?: string;
  /** @default labels.decrease from `NativeUIConfig.labels`, then `accessibilityLabel` */
  decreaseAccessibilityLabel?: string;
  /** Haptic played on change, or `false`. @default 'light' */
  haptic?: keyof HapticsInterface | false;
  style?: StyleProp<ViewStyle>;
  /** Test ID of the root; the buttons receive `{testID}-decrease` and `{testID}-increase`. */
  testID?: string;
}

function frameStyle(theme: Theme, style: StyleProp<ViewStyle>): StyleProp<ViewStyle> {
  const tokens = theme.components.stepper;

  return [
    styles.frame,
    {
      borderRadius: tokens.radius,
      borderWidth: tokens.borderWidth,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    style,
  ];
}

interface StepperValueProps {
  props: StepperProps;
  text: string;
  spokenValue: string;
}

function StepperValue({ props, text, spokenValue }: StepperValueProps) {
  const theme = useTheme();
  const tokens = theme.components.stepper;
  const rollStyle = useValueRoll(props.value);

  return (
    <Animated.Text
      accessibilityLabel={spokenValue}
      accessibilityHint={props.accessibilityHint}
      accessibilityLiveRegion="polite"
      style={[
        theme.typography[tokens.valueVariant],
        styles.value,
        {
          minWidth: tokens.valueMinWidth,
          paddingHorizontal: tokens.valuePaddingHorizontal,
          color: theme.colors.textPrimary,
        },
        rollStyle,
      ]}
    >
      {text}
    </Animated.Text>
  );
}

/** VoiceOver stays on the pressed button, so it has to be told the new value. */
function usePressAnnouncement(spokenValue: string) {
  const pressed = useRef(false);

  useEffect(() => {
    if (!pressed.current) {
      return;
    }

    pressed.current = false;
    announceOnIOS(spokenValue);
  }, [spokenValue]);

  return () => {
    pressed.current = true;
  };
}

function useStepper(props: StepperProps, spokenValue: string) {
  const { value, min = 0, max = Number.MAX_SAFE_INTEGER, step = 1, haptic = 'light' } = props;
  const bounds: StepperBounds = { min, max, step };
  const markPressed = usePressAnnouncement(spokenValue);
  const change = (direction: StepDirection) => {
    if (haptic) {
      getHaptics()[haptic]();
    }

    markPressed();
    props.onChange(stepValue(value, direction, bounds));
  };

  return { bounds, change };
}

/**
 * Small number input with a decrease and an increase button, for counts the
 * user changes by a few steps (guests, quantity). Each button is disabled at
 * its bound, and the value is announced after every change. Dimensions come
 * from `theme.components.stepper`.
 *
 * @example
 * ```tsx
 * <Stepper accessibilityLabel="Guests" value={guests} onChange={setGuests} min={1} max={8} />
 * ```
 */
export function Stepper(props: StepperProps) {
  const { value, disabled = false, testID } = props;
  const theme = useTheme();
  const text = (props.formatValue ?? String)(value);
  const spokenValue = `${props.accessibilityLabel}: ${text}`;
  const { bounds, change } = useStepper(props, spokenValue);
  const nameOf = (action: string) => `${action}, ${props.accessibilityLabel}`;

  return (
    <View testID={testID} style={frameStyle(theme, props.style)}>
      <StepperButton
        glyph="minus"
        accessibilityLabel={props.decreaseAccessibilityLabel ?? nameOf(theme.labels.decrease)}
        aria-describedby={props['aria-describedby']}
        disabled={disabled || !canStep(value, STEP_DIRECTION.decrease, bounds)}
        onPress={() => change(STEP_DIRECTION.decrease)}
        testID={testID ? `${testID}-decrease` : undefined}
      />
      <StepperValue props={props} text={text} spokenValue={spokenValue} />
      <StepperButton
        glyph="plus"
        accessibilityLabel={props.increaseAccessibilityLabel ?? nameOf(theme.labels.increase)}
        aria-describedby={props['aria-describedby']}
        disabled={disabled || !canStep(value, STEP_DIRECTION.increase, bounds)}
        onPress={() => change(STEP_DIRECTION.increase)}
        testID={testID ? `${testID}-increase` : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  value: {
    flexShrink: 1,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
});

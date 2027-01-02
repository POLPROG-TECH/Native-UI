import { useState } from 'react';
import {
  Platform,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { useTheme } from '../theme';
import { descriptionProps, type DescribedControlProps } from './field/fieldAccessibility';
import { PinCell } from './pinInput/PinCell';
import { pinCellState } from './pinInput/pinValue';
import { usePinChange } from './pinInput/usePinChange';
import { useShake } from './pinInput/useShake';
import { hiddenFromAccessibility } from '../utils/hiddenFromAccessibility';
import { leftToRightProps } from '../utils/leftToRightProps';
import { isWeb } from '../utils/platform';

/** What the digits are, which decides what the system may offer to fill in. */
export const PIN_INPUT_PURPOSE = {
  /** A code from an SMS or an app. The keyboard offers it as soon as it arrives. */
  oneTimeCode: 'oneTimeCode',
  /** A PIN the user knows by heart. Nothing is suggested, filled in or saved. */
  pin: 'pin',
} as const;

export type PinInputPurpose = (typeof PIN_INPUT_PURPOSE)[keyof typeof PIN_INPUT_PURPOSE];

export interface PinInputProps extends DescribedControlProps {
  value: string;
  /** Receives digits only, never more than `length`. */
  onChangeText: (value: string) => void;
  /**
   * Called once each time the code becomes complete: when the last digit is
   * entered, and again when a complete code is replaced by a different one
   * (a paste over the old code). The same code reported twice in a row, for
   * example while `value` updates late, counts once.
   */
  onComplete?: (value: string) => void;
  /** Number of digits. @default theme.components.pinInput.defaultLength (6) */
  length?: number;
  /** Hides the digits behind dots. Independent of `purpose`. @default false */
  secure?: boolean;
  /**
   * `pin` turns off SMS autofill and password managers, for a PIN that must not
   * be suggested or saved. It does not hide the digits: add `secure` for that.
   * @default 'oneTimeCode'
   */
  purpose?: PinInputPurpose;
  /** Marks every cell with the error color; turning it on also shakes the row. @default false */
  invalid?: boolean;
  /** @default false */
  disabled?: boolean;
  /** @default false */
  autoFocus?: boolean;
  /** Accessible name of the field (e.g. "Verification code"). */
  accessibilityLabel: string;
  style?: StyleProp<ViewStyle>;
  /** Test ID of the text field; the cell row receives `{testID}-cells`. */
  testID?: string;
}

type AutofillProps = Pick<
  TextInputProps,
  'autoComplete' | 'textContentType' | 'importantForAutofill'
>;

const AUTOFILL: Record<PinInputPurpose, AutofillProps> = {
  oneTimeCode: {
    textContentType: 'oneTimeCode',
    autoComplete: Platform.select({ android: 'sms-otp', default: 'one-time-code' }),
  },
  pin: { textContentType: 'none', autoComplete: 'off', importantForAutofill: 'no' },
};

const HIDDEN_SELECTION_COLOR = 'transparent';

const FADED_OUT_ON_ANDROID = 0.01;

/**
 * Each platform needs a different way to hide the text behind the cells: iOS
 * gives no touches to a view with zero opacity, Android draws a transparent
 * text in the default color, and TalkBack skips a view with zero opacity.
 */
function hiddenTextStyle(): TextStyle {
  return Platform.select<TextStyle>({
    ios: { color: 'transparent' },
    android: { opacity: FADED_OUT_ON_ANDROID },
    default: { opacity: 0 },
  });
}

/** Not in browsers: ARIA allows no value text on a text box. */
function progressProps(progress: string): Pick<TextInputProps, 'accessibilityValue'> {
  return isWeb() ? {} : { accessibilityValue: { text: progress } };
}

interface PinCellsProps {
  value: string;
  length: number;
  focused: boolean;
  secure: boolean;
  invalid: boolean;
  testID: string | undefined;
}

/** Digits read from left to right in every language. */
function PinCells({ value, length, focused, secure, invalid, testID }: PinCellsProps) {
  const gap = useTheme().components.pinInput.gap;
  const shakeStyle = useShake(invalid);

  return (
    <Animated.View style={shakeStyle}>
      <View
        testID={testID}
        {...leftToRightProps([styles.cells, { gap }])}
        {...hiddenFromAccessibility}
      >
        {Array.from({ length }, (_unused, index) => (
          <PinCell
            key={index}
            digit={value.charAt(index)}
            state={pinCellState(index, { value, length, focused })}
            secure={secure}
            invalid={invalid}
          />
        ))}
      </View>
    </Animated.View>
  );
}

interface PinFieldProps {
  props: PinInputProps;
  length: number;
  onFocusChange: (focused: boolean) => void;
}

/**
 * There is no `maxLength` on purpose: the platform would cut a pasted
 * "123 456" before the space is removed and lose the last digit.
 */
function PinField({ props, length, onFocusChange }: PinFieldProps) {
  const { value, disabled = false, purpose = PIN_INPUT_PURPOSE.oneTimeCode } = props;
  const labels = useTheme().labels;
  const change = usePinChange(props, length);

  return (
    <TextInput
      testID={props.testID}
      value={value}
      onChangeText={change}
      onFocus={() => onFocusChange(true)}
      onBlur={() => onFocusChange(false)}
      editable={!disabled}
      autoFocus={props.autoFocus}
      secureTextEntry={props.secure}
      keyboardType="number-pad"
      {...AUTOFILL[purpose]}
      caretHidden
      selectionColor={HIDDEN_SELECTION_COLOR}
      accessibilityLabel={props.accessibilityLabel}
      {...descriptionProps(props)}
      {...progressProps(labels.pinProgress(value.length, length))}
      accessibilityState={{ disabled }}
      style={[styles.input, hiddenTextStyle()]}
    />
  );
}

/**
 * Fixed-length numeric code entry (one-time code or PIN) drawn as separate
 * cells. A single transparent text field sits over the cells, so paste, SMS
 * autofill, the hardware keyboard and screen readers all work as for any
 * text field. Dimensions come from `theme.components.pinInput`.
 *
 * @example
 * ```tsx
 * <PinInput
 *   accessibilityLabel="Verification code"
 *   value={code}
 *   onChangeText={setCode}
 *   onComplete={verify}
 * />
 * ```
 */
export function PinInput(props: PinInputProps) {
  const { value, secure = false, invalid = false, disabled = false, testID } = props;
  const theme = useTheme();
  const length = props.length ?? theme.components.pinInput.defaultLength;
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.root, disabled && { opacity: theme.opacity.disabled }, props.style]}>
      <PinCells
        value={value}
        length={length}
        focused={focused}
        secure={secure}
        invalid={invalid}
        testID={testID ? `${testID}-cells` : undefined}
      />
      <PinField props={props} length={length} onFocusChange={setFocused} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
  },
  cells: {
    flexDirection: 'row',
  },
  input: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
});

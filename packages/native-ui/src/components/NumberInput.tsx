import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from 'react';
import type { KeyboardTypeOptions, TextInput } from 'react-native';
import { useTheme } from '../theme';
import { compareDecimals } from '../utils/decimal';
import { isIOS } from '../utils/platform';
import { Input, type InputProps } from './Input';
import type { NumberInputValue, NumberRules } from './numberInput/evaluateNumber';
import { useNumberText } from './numberInput/useNumberText';

export { INVALID_NUMBER } from './numberInput/evaluateNumber';
export type { NumberInputValue } from './numberInput/evaluateNumber';

type TextInputRef = ComponentRef<typeof TextInput>;

export interface NumberInputProps extends Omit<
  InputProps,
  'value' | 'defaultValue' | 'onChange' | 'onChangeText'
> {
  /**
   * An exact decimal such as `'1234.5'` (always with a dot and without
   * grouping), or `null` for an empty field.
   */
  value: NumberInputValue;
  /**
   * Called while typing with the exact number, `null` for an empty field, or
   * `INVALID_NUMBER` when the text is not an acceptable number. Also called
   * when a change of `min`, `max` or `maxFractionDigits` makes the same text
   * acceptable or not. A first `value` outside the limits shows its error but
   * is not reported.
   */
  onChange: (value: NumberInputValue) => void;
  /** Smallest accepted number, as an exact decimal. */
  min?: string;
  /** Largest accepted number, as an exact decimal. */
  max?: string;
  /** Pads with zeros when the field is left, e.g. 2 for an amount in euros. @default 0 */
  minFractionDigits?: number;
  /** More decimal places than this are an error; nothing is rounded. @default 0 */
  maxFractionDigits?: number;
  /**
   * How numbers are written, e.g. `'pl-PL'`.
   * @default `NativeUIConfig.locale`
   */
  locale?: string;
}

type NumberInputType = ForwardRefExoticComponent<NumberInputProps & RefAttributes<TextInputRef>>;

const ZERO = '0';

function limitOf(limit: string | undefined): string | undefined {
  return limit === '' ? undefined : limit;
}

function resolveRules(
  props: Pick<NumberInputProps, 'min' | 'max' | 'minFractionDigits' | 'maxFractionDigits'>,
): NumberRules {
  const { min, max, minFractionDigits = 0, maxFractionDigits = 0 } = props;

  return {
    min: limitOf(min),
    max: limitOf(max),
    minFractionDigits,
    maxFractionDigits: Math.max(minFractionDigits, maxFractionDigits),
  };
}

function keyboardFor({ min, maxFractionDigits }: NumberRules): KeyboardTypeOptions {
  const acceptsNegative = min === undefined || compareDecimals(min, ZERO) < 0;

  if (acceptsNegative) {
    /* The number pads of iOS have no minus key. */
    return isIOS() ? 'numbers-and-punctuation' : 'numeric';
  }

  return maxFractionDigits > 0 ? 'decimal-pad' : 'number-pad';
}

/**
 * Text field for a number or an amount. It reads and writes numbers the way
 * the locale does and reports them as exact decimal strings, never as floating
 * point numbers. The text is formatted when the field is left, and a text with
 * anything that is not part of a number is an error, not a shorter number.
 *
 * @example
 * ```tsx
 * const [amount, setAmount] = useState<NumberInputValue>(null);
 *
 * <NumberInput
 *   label="Amount"
 *   value={amount}
 *   onChange={setAmount}
 *   min="0"
 *   minFractionDigits={2}
 *   maxFractionDigits={2}
 * />
 * ```
 */
export const NumberInput: NumberInputType = forwardRef<TextInputRef, NumberInputProps>(
  function NumberInput({ value, onChange, onFocus, onBlur, ...props }, ref) {
    const { min, max, minFractionDigits, maxFractionDigits, locale, error, ...field } = props;
    const appLocale = useTheme().locale;
    const rules = resolveRules({ min, max, minFractionDigits, maxFractionDigits });
    const number = useNumberText({ value, onChange, rules, locale: locale ?? appLocale });
    const isProblemVisible = !number.isEditing || Boolean(error);

    return (
      <Input
        keyboardType={keyboardFor(rules)}
        {...field}
        ref={ref}
        value={number.text}
        onChangeText={number.change}
        onFocus={(event) => {
          number.setEditing(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          number.setEditing(false);
          onBlur?.(event);
        }}
        error={(isProblemVisible ? number.problem : undefined) ?? error}
      />
    );
  },
);

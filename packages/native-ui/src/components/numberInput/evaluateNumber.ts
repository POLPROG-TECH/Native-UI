import type { NativeUILabels } from '../../theme/labels';
import { compareDecimals, isDecimal, normalizeDecimal, splitDecimal } from '../../utils/decimal';
import { readDecimal, writeDecimal, type NumberFormat } from '../../utils/numberFormat';

/**
 * The value of a NumberInput whose text is not an acceptable number. Not a
 * string, so code that uses the value without checking for it does not compile.
 */
export const INVALID_NUMBER = false;

/** An exact decimal such as `'1234.5'`, `null` when empty, or `INVALID_NUMBER`. */
export type NumberInputValue = string | null | typeof INVALID_NUMBER;

export interface NumberRules {
  min?: string;
  max?: string;
  minFractionDigits: number;
  maxFractionDigits: number;
}

export interface NumberReading {
  value: NumberInputValue;
  problem: string | undefined;
}

export interface NumberContext {
  rules: NumberRules;
  format: NumberFormat;
  labels: NativeUILabels;
}

function findProblem(value: string, context: NumberContext): string | undefined {
  const { rules, format, labels } = context;
  const { min, max, minFractionDigits, maxFractionDigits } = rules;
  const write = (limit: string) => writeDecimal(limit, format, { minFractionDigits });

  if ((splitDecimal(value)?.fraction.length ?? 0) > maxFractionDigits) {
    return labels.numberTooPrecise(maxFractionDigits);
  }

  if (min !== undefined && compareDecimals(value, min) < 0) {
    return labels.numberTooSmall(write(min));
  }

  if (max !== undefined && compareDecimals(value, max) > 0) {
    return labels.numberTooLarge(write(max));
  }

  return undefined;
}

export function evaluateNumber(text: string, context: NumberContext): NumberReading {
  if (text.trim() === '') {
    return { value: null, problem: undefined };
  }

  const decimal = readDecimal(text, context.format);

  if (decimal === null) {
    return { value: INVALID_NUMBER, problem: context.labels.numberInvalid };
  }

  const value = normalizeDecimal(decimal);
  const problem = findProblem(value, context);

  return { value: problem ? INVALID_NUMBER : value, problem };
}

export function isSameNumber(a: NumberInputValue, b: NumberInputValue): boolean {
  const areDecimals =
    typeof a === 'string' && typeof b === 'string' && isDecimal(a) && isDecimal(b);

  return areDecimals ? compareDecimals(a, b) === 0 : a === b;
}

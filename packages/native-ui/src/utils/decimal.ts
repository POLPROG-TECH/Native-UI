/*
 * Amounts stay strings: as floating point numbers 0.1 + 0.2 is not 0.3 and
 * 1234567890123456.78 loses its last digit.
 */
const DECIMAL_RE = /^(-?)(\d+)(?:\.(\d+))?$/;
const LEADING_ZEROS_RE = /^0+(?=\d)/;
const TRAILING_ZEROS_RE = /0+$/;

export const MINUS = '-';
export const ZERO = '0';

export interface DecimalParts {
  isNegative: boolean;
  integer: string;
  fraction: string;
}

export function splitDecimal(value: string): DecimalParts | null {
  const match = DECIMAL_RE.exec(value);

  if (!match) {
    return null;
  }

  const [, sign, digits = '', decimals = ''] = match;
  const integer = digits.replace(LEADING_ZEROS_RE, '');
  const fraction = decimals.replace(TRAILING_ZEROS_RE, '');
  const isZero = integer === ZERO && fraction === '';

  return { isNegative: sign === MINUS && !isZero, integer, fraction };
}

export function requireDecimal(value: string): DecimalParts {
  const parts = splitDecimal(value);

  if (!parts) {
    throw new RangeError(`[native-ui] "${value}" is not a decimal number such as "1234.5".`);
  }

  return parts;
}

export function joinDecimal({ isNegative, integer, fraction }: DecimalParts): string {
  return `${isNegative ? MINUS : ''}${integer}${fraction && `.${fraction}`}`;
}

export function normalizeDecimal(value: string): string {
  return joinDecimal(requireDecimal(value));
}

function compareText(a: string, b: string): number {
  if (a === b) {
    return 0;
  }

  return a < b ? -1 : 1;
}

/** Digits of equal length compare like numbers when they compare as text. */
function compareMagnitudes(a: DecimalParts, b: DecimalParts): number {
  const integerLength = Math.max(a.integer.length, b.integer.length);
  const fractionLength = Math.max(a.fraction.length, b.fraction.length);
  const align = ({ integer, fraction }: DecimalParts) =>
    integer.padStart(integerLength, ZERO) + fraction.padEnd(fractionLength, ZERO);

  return compareText(align(a), align(b));
}

export function isDecimal(value: string): boolean {
  return DECIMAL_RE.test(value);
}

export function compareDecimals(a: string, b: string): number {
  const left = requireDecimal(a);
  const right = requireDecimal(b);

  if (left.isNegative !== right.isNegative) {
    return left.isNegative ? -1 : 1;
  }

  const order = compareMagnitudes(left, right);

  return left.isNegative ? -order : order;
}

/**
 * An amount in the smallest unit of its currency, the usual form for storing
 * and adding money. `fractionDigits` is 2 for PLN and EUR, 0 for JPY, 3 for
 * KWD. Throws a `RangeError` instead of rounding an amount that is too precise
 * or too large to be an exact integer.
 *
 * @example
 * ```ts
 * decimalToMinorUnits('1234.5', 2); // 123450
 * ```
 */
export function decimalToMinorUnits(value: string, fractionDigits: number): number {
  const { isNegative, integer, fraction } = requireDecimal(value);
  const magnitude = Number(integer + fraction.padEnd(fractionDigits, ZERO));

  if (fraction.length > fractionDigits || !Number.isSafeInteger(magnitude)) {
    throw new RangeError(
      `[native-ui] "${value}" has no exact value with ${fractionDigits} decimal places.`,
    );
  }

  return isNegative ? -magnitude : magnitude;
}

/**
 * The reverse of `decimalToMinorUnits`, with all decimal places written out.
 *
 * @example
 * ```ts
 * minorUnitsToDecimal(123450, 2); // '1234.50'
 * ```
 */
export function minorUnitsToDecimal(units: number, fractionDigits: number): string {
  if (!Number.isSafeInteger(units)) {
    throw new RangeError(`[native-ui] ${units} is not an exact integer amount.`);
  }

  const digits = String(Math.abs(units)).padStart(fractionDigits + 1, ZERO);
  const split = digits.length - fractionDigits;

  return joinDecimal({
    isNegative: units < 0,
    integer: digits.slice(0, split),
    fraction: digits.slice(split),
  });
}

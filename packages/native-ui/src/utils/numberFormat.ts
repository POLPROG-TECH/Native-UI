import { joinDecimal, MINUS, requireDecimal, ZERO, type DecimalParts } from './decimal';
import { toAsciiDigits } from './digits';

export interface NumberFormat {
  decimal: string;
  group: string;
  groupSize: number;
  outerGroupSize: number;
  /** Shorter integers are left ungrouped, e.g. "1234" in Polish and Spanish. */
  minGroupedLength: number;
}

/* Enough digits for two full groups, also where the outer groups have two. */
const SAMPLE = 12345678.5;
const SHORT_SAMPLE = 1234;
const SHORT_SAMPLE_LENGTH = 4;

/* Marks that keep a number in reading order inside right-to-left text. */
const DIRECTION_MARKS_RE = /[\u061c\u200e\u200f]/g;
const MINUS_SIGNS_RE = /[\u2212\u2013]/g;
const SIGNED_RE = /^([+-]?)(.*)$/;
const DIGITS_RE = /^\d*$/;
const NON_DIGITS_RE = /\D+/g;
const DOT = '.';

const SPACES_RE = /\s/g;
const APOSTROPHES_RE = /[’]/g;
const SPACE = ' ';
const APOSTROPHE = "'";

const FALLBACK_LOCALE = 'en-US';
const STARTS_WITH_DIGIT_RE = /^\d/;

const formats = new Map<string, NumberFormat>();

function writeNumber(locale: string, value: number): string {
  const text = new Intl.NumberFormat(locale).format(value);

  return toAsciiDigits(text).replace(DIRECTION_MARKS_RE, '');
}

function isReadableLocale(locale: string): boolean {
  try {
    return STARTS_WITH_DIGIT_RE.test(writeNumber(locale, SAMPLE));
  } catch {
    return false;
  }
}

/*
 * Read from a formatted number instead of `formatToParts`, which Hermes does
 * not have on every platform.
 */
function readFormat(locale: string): NumberFormat {
  const sample = writeNumber(locale, SAMPLE);
  const separators: string[] = sample.match(NON_DIGITS_RE) ?? [];
  const [, group, outerGroup] = sample.split(NON_DIGITS_RE).reverse();
  const isShortGrouped = writeNumber(locale, SHORT_SAMPLE).length > SHORT_SAMPLE_LENGTH;

  return {
    decimal: separators[separators.length - 1] ?? DOT,
    group: separators.length > 1 ? (separators[0] ?? '') : '',
    groupSize: group?.length ?? 0,
    outerGroupSize: outerGroup?.length ?? 0,
    minGroupedLength: isShortGrouped ? SHORT_SAMPLE_LENGTH : SHORT_SAMPLE_LENGTH + 1,
  };
}

export function getNumberFormat(locale: string): NumberFormat {
  const known = formats.get(locale);

  if (known) {
    return known;
  }

  const format = readFormat(isReadableLocale(locale) ? locale : FALLBACK_LOCALE);

  formats.set(locale, format);

  return format;
}

function groupDigits(digits: string, format: NumberFormat): string {
  if (!format.group || digits.length < format.minGroupedLength) {
    return digits;
  }

  const groups = [digits.slice(-format.groupSize)];
  let rest = digits.slice(0, -format.groupSize);

  while (rest) {
    groups.unshift(rest.slice(-format.outerGroupSize));
    rest = rest.slice(0, -format.outerGroupSize);
  }

  return groups.join(format.group);
}

export interface WriteDecimalOptions {
  minFractionDigits?: number;
  isGrouped?: boolean;
}

export function writeDecimal(
  value: string,
  format: NumberFormat,
  { minFractionDigits = 0, isGrouped = true }: WriteDecimalOptions = {},
): string {
  const { isNegative, integer, fraction } = requireDecimal(value);
  const decimals = fraction.padEnd(minFractionDigits, ZERO);
  const digits = isGrouped ? groupDigits(integer, format) : integer;

  return `${isNegative ? MINUS : ''}${digits}${decimals && format.decimal + decimals}`;
}

/**
 * No number starts with a group of zeros: "0.125" read as German is a fraction
 * typed with the wrong separator, and must not become 125.
 */
function ungroup(integer: string, separator: string, format: NumberFormat): string | null {
  const groups = integer.split(separator);
  const [first = '', ...others] = groups;
  const last = others.pop();
  const isComplete =
    first.length > 0 &&
    !first.startsWith(ZERO) &&
    first.length <= Math.max(format.groupSize, format.outerGroupSize) &&
    last?.length === format.groupSize &&
    others.every((group) => group.length === format.outerGroupSize);

  return isComplete && groups.every((group) => DIGITS_RE.test(group)) ? groups.join('') : null;
}

function unifySeparators(text: string): string {
  return text.replace(SPACES_RE, SPACE).replace(APOSTROPHES_RE, APOSTROPHE);
}

/*
 * Two different separators are refused: "1 234,567" is not 1234567, although
 * English groups with commas.
 */
function readInteger(integer: string, format: NumberFormat): string | null {
  if (DIGITS_RE.test(integer)) {
    return integer;
  }

  const [separator = '', ...others] = new Set(integer.replace(/\d/g, ''));
  const known = [SPACE, APOSTROPHE, unifySeparators(format.group)];

  return others.length === 0 && known.includes(separator)
    ? ungroup(integer, separator, format)
    : null;
}

/** The keyboard follows the device, so a dot may come where the app expects a comma. */
function unifyDecimal(text: string, format: NumberFormat): string {
  return format.group === DOT ? text : text.split(DOT).join(format.decimal);
}

function splitTypedNumber(text: string, format: NumberFormat): DecimalParts | null {
  const plain = toAsciiDigits(text)
    .replace(DIRECTION_MARKS_RE, '')
    .replace(MINUS_SIGNS_RE, MINUS)
    .trim();
  const [, sign, body = ''] = SIGNED_RE.exec(plain) ?? [];
  const unified = unifyDecimal(unifySeparators(body.trim()), format);
  const [integer = '', fraction = '', ...others] = unified.split(format.decimal);

  return others.length > 0 ? null : { isNegative: sign === MINUS, integer, fraction };
}

export function readDecimal(text: string, format: NumberFormat): string | null {
  const typed = splitTypedNumber(text, format);

  if (typed === null || !DIGITS_RE.test(typed.fraction)) {
    return null;
  }

  const integer = readInteger(typed.integer, format);
  const isEmpty = !integer && !typed.fraction;

  return integer === null || isEmpty ? null : joinDecimal({ ...typed, integer: integer || ZERO });
}

export interface FormatDecimalOptions {
  /** BCP 47 tag, e.g. `'pl-PL'`, else English is used. In a component, `useTheme().locale`. */
  locale: string;
  /** Pads the fraction with zeros, e.g. 2 for most currencies. @default 0 */
  minFractionDigits?: number;
}

/**
 * Writes an exact decimal string for people to read. Unlike `Intl`, it never
 * turns the value into a floating point number and never rounds it. Text that
 * is not an exact decimal, such as `''` or `'1,5'`, throws a `RangeError`.
 *
 * @example
 * ```ts
 * formatDecimal('1234567.5', { locale: 'de-DE', minFractionDigits: 2 }); // '1.234.567,50'
 * ```
 */
export function formatDecimal(value: string, options: FormatDecimalOptions): string {
  const { locale, minFractionDigits } = options;

  return writeDecimal(value, getNumberFormat(locale), { minFractionDigits });
}

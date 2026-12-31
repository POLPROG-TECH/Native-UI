const DECIMAL_SEPARATOR = { dot: '.', comma: ',' } as const;

export type DecimalSeparator = (typeof DECIMAL_SEPARATOR)[keyof typeof DECIMAL_SEPARATOR];

export interface ParseDecimalOptions {
  /**
   * The decimal separator of the input's locale, when known (e.g. `','` for
   * `pl-PL`, `'.'` for `en-US`). Every other `.`, `,` or apostrophe is then
   * treated as a thousands separator, which resolves inputs such as `1,234`
   * that are ambiguous without a locale. When omitted, the separator is
   * inferred from the input (see {@link parseDecimalInput}).
   */
  decimalSeparator?: DecimalSeparator;
}

/* `\s` also covers the non-breaking and narrow spaces that `Intl.NumberFormat` groups with. */
const WHITESPACE_RE = /\s/g;
/* Apostrophes group thousands in de-CH / it-CH ("1'234.50"). */
const APOSTROPHE_RE = /['’]/g;

/* Plain decimal notation only: `Number` would also accept "0x10", "1e5" and "Infinity". */
const DECIMAL_RE = /^[+-]?(\d+\.?\d*|\.\d+)$/;

const EVERY: Record<DecimalSeparator, RegExp> = { '.': /\./g, ',': /,/g };

function groupingBeside(decimal: DecimalSeparator): DecimalSeparator {
  return decimal === DECIMAL_SEPARATOR.comma ? DECIMAL_SEPARATOR.dot : DECIMAL_SEPARATOR.comma;
}

function normaliseWithSeparator(raw: string, decimal: DecimalSeparator): string {
  return raw.replace(EVERY[groupingBeside(decimal)], '').replace(decimal, DECIMAL_SEPARATOR.dot);
}

/**
 * With both kinds of separators, the last one is the decimal point. A single
 * kind is the decimal point when it occurs once ("12,50") and grouping when it
 * repeats ("1,234,567").
 */
function normaliseInferred(raw: string): string {
  const { comma, dot } = DECIMAL_SEPARATOR;
  const last = raw.lastIndexOf(comma) > raw.lastIndexOf(dot) ? comma : dot;
  const isRepeated = raw.indexOf(last) !== raw.lastIndexOf(last);

  if (isRepeated && !raw.includes(groupingBeside(last))) {
    return raw.replace(EVERY[last], '');
  }

  return normaliseWithSeparator(raw, last);
}

/**
 * Parse a user-entered number, accepting both comma and dot as the decimal
 * separator and ignoring thousands grouping (spaces, non-breaking spaces,
 * apostrophes, or the non-decimal separator). Many European keyboards
 * produce a comma, which plain `parseFloat` would truncate ("12,50" becomes
 * 12), and pasted amounts often carry grouping ("1 234,56").
 *
 * Without `options.decimalSeparator` the separator is inferred: when both
 * appear the last one is decimal; a single comma or dot is decimal; a
 * repeated one is grouping. Pass the locale's separator to remove the remaining
 * ambiguity (`"1,234"` is 1.234 inferred, 1234 with `decimalSeparator: '.'`).
 *
 * Returns `NaN` for empty or non-numeric input (including trailing garbage
 * such as `"12abc"` and programming notations such as `"1e5"` or `"0x10"`),
 * so callers can validate with `Number.isNaN(...)`.
 *
 * @example
 * ```ts
 * parseDecimalInput('12,50');     // 12.5
 * parseDecimalInput('1 234,56');  // 1234.56
 * parseDecimalInput('1,234.56');  // 1234.56
 * parseDecimalInput('1,234', { decimalSeparator: '.' }); // 1234
 * parseDecimalInput('abc');       // NaN
 * ```
 */
export function parseDecimalInput(input: string, options: ParseDecimalOptions = {}): number {
  const raw = input.trim().replace(WHITESPACE_RE, '').replace(APOSTROPHE_RE, '');

  if (!raw) {
    return NaN;
  }

  const normalised = options.decimalSeparator
    ? normaliseWithSeparator(raw, options.decimalSeparator)
    : normaliseInferred(raw);

  return DECIMAL_RE.test(normalised) ? Number(normalised) : NaN;
}

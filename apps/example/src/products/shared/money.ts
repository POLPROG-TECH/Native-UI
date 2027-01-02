import { formatDecimal, minorUnitsToDecimal } from '@polprog/native-ui';

export const CURRENCY = { code: 'PLN', fractionDigits: 2 } as const;

/** The sign between whole numbers and the rest, in the language of the app. */
export function decimalSeparator(locale: string): string {
  return formatDecimal('0.5', { locale }).slice(1, 2);
}

export function formatMoney(cents: number, locale: string): string {
  const { code, fractionDigits } = CURRENCY;
  const amount = minorUnitsToDecimal(cents, fractionDigits);

  return `${formatDecimal(amount, { locale, minFractionDigits: fractionDigits })} ${code}`;
}

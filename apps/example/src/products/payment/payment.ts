import { decimalToMinorUnits } from '@polprog/native-ui';
import { CURRENCY } from '../shared/money';

export interface Contact {
  id: string;
  name: string;
  initials: string;
  detail: string;
}

export const CONTACTS: ReadonlyArray<Contact> = [
  { id: 'ada', name: 'Ada Kowal', initials: 'AK', detail: 'Paid on 12 December' },
  { id: 'grace', name: 'Grace Lis', initials: 'GL', detail: 'Paid on 3 December' },
  { id: 'linus', name: 'Linus Wrona', initials: 'LW', detail: 'Never paid before' },
];

export const ACCOUNT = { daily: 'daily', savings: 'savings' } as const;

export type AccountId = (typeof ACCOUNT)[keyof typeof ACCOUNT];

export const ACCOUNTS: Record<AccountId, { name: string; cents: number }> = {
  [ACCOUNT.daily]: { name: 'Daily', cents: 84_260 },
  [ACCOUNT.savings]: { name: 'Savings', cents: 1_240_000 },
};

export const PAD_KEY = { separator: '.', erase: 'erase' } as const;

export const PAD_ROWS: ReadonlyArray<ReadonlyArray<string>> = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  [PAD_KEY.separator, '0', PAD_KEY.erase],
];

export const QUICK_AMOUNTS: ReadonlyArray<string> = ['20', '50', '100', '250'];

const EMPTY = '';
const ZERO = '0';
/** Up to 99999.99, also half written, such as `12.`. */
const WRITABLE_AMOUNT = /^\d{1,5}(\.\d{0,2})?$/;

export function typeKey(amount: string, key: string): string {
  if (key === PAD_KEY.erase) {
    return amount.slice(0, -1);
  }

  if (amount === EMPTY && key === PAD_KEY.separator) {
    return `${ZERO}${key}`;
  }

  const next = amount === ZERO && key !== PAD_KEY.separator ? key : `${amount}${key}`;

  return WRITABLE_AMOUNT.test(next) ? next : amount;
}

export function centsOf(amount: string): number {
  return decimalToMinorUnits(amount.replace(/\.$/, '') || ZERO, CURRENCY.fractionDigits);
}

import {
  decimalToMinorUnits,
  formatDecimal,
  INVALID_NUMBER,
  minorUnitsToDecimal,
  type NumberInputValue,
  type SelectOption,
} from '@polprog/native-ui';

export const CURRENCY = { code: 'PLN', fractionDigits: 2 } as const;

export const CATEGORY = { food: 'food', travel: 'travel', home: 'home', health: 'health' } as const;

export type Category = (typeof CATEGORY)[keyof typeof CATEGORY];

export const CATEGORIES: SelectOption<Category>[] = [
  { value: CATEGORY.food, label: 'Food' },
  { value: CATEGORY.travel, label: 'Travel' },
  { value: CATEGORY.home, label: 'Home' },
  { value: CATEGORY.health, label: 'Health' },
];

/** Fixed days instead of today, so the example looks the same on every run. */
export const DAYS: SelectOption[] = [
  { value: '2026-12-23', label: '23 December' },
  { value: '2026-12-22', label: '22 December' },
  { value: '2026-12-21', label: '21 December' },
];

export const PEOPLE: SelectOption[] = [
  { value: 'ada', label: 'Ada' },
  { value: 'grace', label: 'Grace' },
  { value: 'katherine', label: 'Katherine' },
  { value: 'linus', label: 'Linus' },
];

export interface Expense {
  id: string;
  title: string;
  cents: number;
  category: Category;
  day: string;
  people: string[];
  note: string;
}

export const FIRST_EXPENSES: Expense[] = [
  {
    id: 'expense-1',
    title: 'Groceries',
    cents: 18_640,
    category: CATEGORY.food,
    day: '2026-12-22',
    people: ['ada', 'grace'],
    note: '',
  },
  {
    id: 'expense-2',
    title: 'Train to Gdańsk',
    cents: 12_900,
    category: CATEGORY.travel,
    day: '2026-12-21',
    people: ['ada'],
    note: 'Return ticket',
  },
];

export interface ExpenseDraft {
  title: string;
  amount: NumberInputValue;
  category: Category | null;
  day: string | null;
  people: string[];
  note: string;
}

const EMPTY_DRAFT: ExpenseDraft = {
  title: '',
  amount: null,
  category: null,
  day: '2026-12-23',
  people: ['ada'],
  note: '',
};

export function toDraft(expense: Expense | null): ExpenseDraft {
  if (!expense) {
    return EMPTY_DRAFT;
  }

  const { title, cents, category, day, people, note } = expense;

  return {
    title,
    amount: minorUnitsToDecimal(cents, CURRENCY.fractionDigits),
    category,
    day,
    people,
    note,
  };
}

function findAmountError(amount: NumberInputValue): string | undefined {
  return amount === null || amount === INVALID_NUMBER ? 'Enter an amount' : undefined;
}

export function validateDraft({ title, amount, category, day, people }: ExpenseDraft) {
  return {
    fieldErrors: {
      title: title.trim() ? undefined : 'Enter a title',
      amount: findAmountError(amount),
      category: category ? undefined : 'Choose a category',
      day: day ? undefined : 'Choose a day',
      people: people.length > 0 ? undefined : 'Choose at least one person',
    },
  };
}

export function toExpense(id: string, draft: ExpenseDraft): Expense | null {
  const { title, amount, category, day, people, note } = draft;

  if (amount === null || amount === INVALID_NUMBER || !category || !day) {
    return null;
  }

  return {
    id,
    title: title.trim(),
    cents: decimalToMinorUnits(amount, CURRENCY.fractionDigits),
    category,
    day,
    people,
    note,
  };
}

export function formatMoney(cents: number, locale: string): string {
  const { code, fractionDigits } = CURRENCY;
  const amount = minorUnitsToDecimal(cents, fractionDigits);

  return `${formatDecimal(amount, { locale, minFractionDigits: fractionDigits })} ${code}`;
}

export function labelOf<T extends string>(options: SelectOption<T>[], value: T): string {
  return options.find((option) => option.value === value)?.label ?? value;
}

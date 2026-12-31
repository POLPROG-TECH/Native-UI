import { useCallback } from 'react';
import { useDocsLanguage, type DocsLanguage } from '../../../shared/docsGlobals';

export const SHOWCASE_TAB = {
  overview: 'overview',
  expenses: 'expenses',
  settings: 'settings',
} as const;

export type ShowcaseTab = (typeof SHOWCASE_TAB)[keyof typeof SHOWCASE_TAB];

export const EXPENSE_CATEGORY = { materials: 'materials', labour: 'labour' } as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORY)[keyof typeof EXPENSE_CATEGORY];

export const EXPENSE_FILTER = { all: 'all', ...EXPENSE_CATEGORY } as const;

export type ExpenseFilter = (typeof EXPENSE_FILTER)[keyof typeof EXPENSE_FILTER];

export interface ExpenseRecord {
  id: string;
  vendor: string;
  amount: number;
  category: ExpenseCategory;
  initiallyPaid: boolean;
}

export interface Expense extends ExpenseRecord {
  title: string;
}

interface MoneyFormat {
  currency: string;
  locales: Record<DocsLanguage, string>;
}

export const SHOWCASE_MONEY = {
  currency: 'EUR',
  locales: { en: 'en-IE', pl: 'pl-PL' },
} as const satisfies MoneyFormat;

export const SHOWCASE_BUDGET_TOTAL = 18000;

export const SHOWCASE_SEND_DELAY_MS = 1200;

export const SHOWCASE_RECENT_COUNT = 2;

export const SHOWCASE_TABS: ReadonlyArray<ShowcaseTab> = Object.values(SHOWCASE_TAB);

export const SHOWCASE_CATEGORIES: ReadonlyArray<ExpenseCategory> = Object.values(EXPENSE_CATEGORY);

export const SHOWCASE_FILTERS: ReadonlyArray<ExpenseFilter> = Object.values(EXPENSE_FILTER);

export const SHOWCASE_EXPENSES = [
  {
    id: 'tiles',
    vendor: 'Tile Depot',
    amount: 2340,
    category: EXPENSE_CATEGORY.materials,
    initiallyPaid: true,
  },
  {
    id: 'plumber',
    vendor: 'J. Nowak',
    amount: 1850,
    category: EXPENSE_CATEGORY.labour,
    initiallyPaid: true,
  },
  {
    id: 'cabinets',
    vendor: 'Oak & Co',
    amount: 4120,
    category: EXPENSE_CATEGORY.materials,
    initiallyPaid: true,
  },
  {
    id: 'electric',
    vendor: 'Volt Pro',
    amount: 1430,
    category: EXPENSE_CATEGORY.labour,
    initiallyPaid: false,
  },
  {
    id: 'worktop',
    vendor: 'Stone Lab',
    amount: 2760,
    category: EXPENSE_CATEGORY.materials,
    initiallyPaid: true,
  },
  {
    id: 'painting',
    vendor: 'ColourWorks',
    amount: 980,
    category: EXPENSE_CATEGORY.labour,
    initiallyPaid: false,
  },
] as const satisfies ReadonlyArray<ExpenseRecord>;

export type ExpenseId = (typeof SHOWCASE_EXPENSES)[number]['id'];

const moneyFormats = new Map<DocsLanguage, Intl.NumberFormat>();

function moneyFormat(language: DocsLanguage): Intl.NumberFormat {
  const cached = moneyFormats.get(language);

  if (cached) {
    return cached;
  }

  const format = new Intl.NumberFormat(SHOWCASE_MONEY.locales[language], {
    style: 'currency',
    currency: SHOWCASE_MONEY.currency,
    maximumFractionDigits: 0,
  });

  moneyFormats.set(language, format);

  return format;
}

export function formatMoney(amount: number, language: DocsLanguage): string {
  return moneyFormat(language).format(amount);
}

export function useFormatMoney(): (amount: number) => string {
  const language = useDocsLanguage();

  return useCallback((amount: number) => formatMoney(amount, language), [language]);
}

export function localizeExpenses(titles: Record<ExpenseId, string>): Expense[] {
  return SHOWCASE_EXPENSES.map((expense) => ({ ...expense, title: titles[expense.id] }));
}

export function initialPaidIds(): ReadonlySet<string> {
  return new Set(SHOWCASE_EXPENSES.filter((expense) => expense.initiallyPaid).map(({ id }) => id));
}

export function matchesExpense(expense: Expense, filter: ExpenseFilter, query: string): boolean {
  const needle = query.trim().toLowerCase();
  const inCategory = filter === EXPENSE_FILTER.all || expense.category === filter;
  const inText = `${expense.title} ${expense.vendor}`.toLowerCase().includes(needle);

  return inCategory && inText;
}

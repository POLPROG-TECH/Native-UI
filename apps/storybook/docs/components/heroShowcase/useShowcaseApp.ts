import { useCallback, useEffect, useMemo, useState } from 'react';
import { useShowcaseCopy } from './showcaseCopy';
import {
  EXPENSE_FILTER,
  SHOWCASE_BUDGET_TOTAL,
  SHOWCASE_EXPENSES,
  SHOWCASE_SEND_DELAY_MS,
  SHOWCASE_TAB,
  initialPaidIds,
  localizeExpenses,
  matchesExpense,
  type Expense,
  type ExpenseCategory,
  type ExpenseFilter,
  type ShowcaseTab,
} from './showcaseData';

export const QUOTE_STATUS = { idle: 'idle', sending: 'sending', sent: 'sent' } as const;

export type QuoteStatus = (typeof QUOTE_STATUS)[keyof typeof QUOTE_STATUS];

/**
 * Lives above the scene layers: a theme reveal renders two of them at once,
 * which must not reset what the visitor did.
 */
export interface ShowcaseApp {
  tab: ShowcaseTab;
  selectTab: (tab: ShowcaseTab) => void;
  query: string;
  setQuery: (query: string) => void;
  filter: ExpenseFilter;
  setFilter: (filter: ExpenseFilter) => void;
  expenses: ReadonlyArray<Expense>;
  visibleExpenses: ReadonlyArray<Expense>;
  isPaid: (id: string) => boolean;
  togglePaid: (id: string) => void;
  spent: number;
  spentByCategory: Record<ExpenseCategory, number>;
  spentRatio: number;
  left: number;
  alerts: boolean;
  setAlerts: (value: boolean) => void;
  quote: QuoteStatus;
  sendQuote: () => void;
}

function usePaidExpenses() {
  const [paidIds, setPaidIds] = useState(initialPaidIds);

  const togglePaid = useCallback((id: string) => {
    setPaidIds((current) => {
      const next = new Set(current);

      if (!next.delete(id)) {
        next.add(id);
      }

      return next;
    });
  }, []);

  const spent = useMemo(
    () =>
      SHOWCASE_EXPENSES.filter(({ id }) => paidIds.has(id)).reduce(
        (sum, expense) => sum + expense.amount,
        0,
      ),
    [paidIds],
  );

  const spentByCategory = useMemo(() => {
    const totals: Record<ExpenseCategory, number> = { materials: 0, labour: 0 };

    SHOWCASE_EXPENSES.filter(({ id }) => paidIds.has(id)).forEach((expense) => {
      totals[expense.category] += expense.amount;
    });

    return totals;
  }, [paidIds]);

  const isPaid = useCallback((id: string) => paidIds.has(id), [paidIds]);

  return { isPaid, togglePaid, spent, spentByCategory };
}

function useQuote() {
  const [quote, setQuote] = useState<QuoteStatus>(QUOTE_STATUS.idle);

  useEffect(() => {
    if (quote !== QUOTE_STATUS.sending) {
      return undefined;
    }

    const timer = window.setTimeout(() => setQuote(QUOTE_STATUS.sent), SHOWCASE_SEND_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [quote]);

  const sendQuote = useCallback(() => setQuote(QUOTE_STATUS.sending), []);

  return { quote, sendQuote };
}

function useExpenseList() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<ExpenseFilter>(EXPENSE_FILTER.all);
  const { titles } = useShowcaseCopy().expenses;
  const expenses = useMemo(() => localizeExpenses(titles), [titles]);

  const visibleExpenses = useMemo(
    () => expenses.filter((expense) => matchesExpense(expense, filter, query)),
    [expenses, filter, query],
  );

  return { query, setQuery, filter, setFilter, expenses, visibleExpenses };
}

export function useShowcaseApp(): ShowcaseApp {
  const [tab, selectTab] = useState<ShowcaseTab>(SHOWCASE_TAB.overview);
  const [alerts, setAlerts] = useState(true);
  const list = useExpenseList();
  const { isPaid, togglePaid, spent, spentByCategory } = usePaidExpenses();
  const { quote, sendQuote } = useQuote();

  return {
    tab,
    selectTab,
    ...list,
    isPaid,
    togglePaid,
    spent,
    spentByCategory,
    spentRatio: spent / SHOWCASE_BUDGET_TOTAL,
    left: SHOWCASE_BUDGET_TOTAL - spent,
    alerts,
    setAlerts,
    quote,
    sendQuote,
  };
}

import { useRef, useState } from 'react';
import { answer } from '../shared/simulatedService';
import { FIRST_EXPENSES, type Expense } from './expense';

function upsert(expenses: Expense[], expense: Expense): Expense[] {
  const isKnown = expenses.some(({ id }) => id === expense.id);

  return isKnown
    ? expenses.map((known) => (known.id === expense.id ? expense : known))
    : [expense, ...expenses];
}

export function useExpenses(isServerDown: boolean) {
  const [expenses, setExpenses] = useState(FIRST_EXPENSES);
  const lastNumber = useRef(FIRST_EXPENSES.length);

  const save = async (expense: Expense) => {
    const saved = await answer(expense, { isFailing: isServerDown });

    setExpenses((current) => upsert(current, saved));
  };

  const remove = async (id: string) => {
    await answer(id, { isFailing: isServerDown });
    setExpenses((current) => current.filter((expense) => expense.id !== id));
  };

  const nextId = () => {
    lastNumber.current += 1;

    return `expense-${lastNumber.current}`;
  };

  return { expenses, save, remove, nextId };
}

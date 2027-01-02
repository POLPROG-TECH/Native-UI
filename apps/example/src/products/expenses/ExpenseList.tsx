import {
  Button,
  EmptyState,
  ListItem,
  ListSection,
  StatTile,
  useTheme,
  VStack,
} from '@polprog/native-ui';
import { formatMoney } from '../shared/money';
import { CATEGORIES, DAYS, labelOf, type Expense } from './expense';

export interface ExpenseListProps {
  expenses: Expense[];
  onAdd: () => void;
  onOpen: (expense: Expense) => void;
}

export function ExpenseList({ expenses, onAdd, onOpen }: ExpenseListProps) {
  const { locale } = useTheme();
  const total = expenses.reduce((sum, { cents }) => sum + cents, 0);

  return (
    <VStack gap="md">
      <StatTile label="Total" value={formatMoney(total, locale)} testID="expense-total" />
      {expenses.length > 0 ? (
        <ListSection grouped>
          {expenses.map((expense) => (
            <ListItem
              key={expense.id}
              title={expense.title}
              subtitle={`${labelOf(CATEGORIES, expense.category)}, ${labelOf(DAYS, expense.day)}`}
              value={formatMoney(expense.cents, locale)}
              onPress={() => onOpen(expense)}
              testID={expense.id}
            />
          ))}
        </ListSection>
      ) : (
        <EmptyState title="No expenses" message="Add the first one to see the total." />
      )}
      <Button title="Add expense" onPress={onAdd} testID="expense-add" />
    </VStack>
  );
}

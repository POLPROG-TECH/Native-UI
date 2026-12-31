import { Switch, VStack } from '@polprog/native-ui';
import { useState } from 'react';
import { ProductFrame } from '../shared/ProductFrame';
import type { ProductProps } from '../shared/productProps';
import type { Expense } from './expense';
import { ExpenseEditor } from './ExpenseEditor';
import { ExpenseList } from './ExpenseList';
import { useExpenses } from './useExpenses';

interface OpenEditor {
  id: string;
  expense: Expense | null;
}

function Expenses() {
  const [isServerDown, setIsServerDown] = useState(false);
  const { expenses, save, remove, nextId } = useExpenses(isServerDown);
  const [editor, setEditor] = useState<OpenEditor | null>(null);

  return (
    <VStack gap="lg">
      <Switch
        label="Simulate a server that is down"
        value={isServerDown}
        onValueChange={setIsServerDown}
        testID="server-down"
      />
      {editor ? (
        <ExpenseEditor
          {...editor}
          onSave={save}
          onDelete={remove}
          onClose={() => setEditor(null)}
        />
      ) : (
        <ExpenseList
          expenses={expenses}
          onAdd={() => setEditor({ id: nextId(), expense: null })}
          onOpen={(expense) => setEditor({ id: expense.id, expense })}
        />
      )}
    </VStack>
  );
}

export function ExpensesProduct({ onBack }: ProductProps) {
  return (
    <ProductFrame
      title="Expenses"
      note="The people, the amounts and the server are simulated. Nothing is sent or stored."
      onBack={onBack}
    >
      <Expenses />
    </ProductFrame>
  );
}

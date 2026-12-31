import { useState } from 'react';
import { Select, VStack, type SelectOption } from '@polprog/native-ui';

const categoryOptions: SelectOption<string>[] = [
  { label: 'Food & Drink', value: 'food', icon: '🍕' },
  { label: 'Transport', value: 'transport', icon: '🚗' },
  { label: 'Shopping', value: 'shopping', icon: '🛍️' },
  { label: 'Entertainment', value: 'entertainment', icon: '🎬' },
  { label: 'Health', value: 'health', icon: '💊' },
  { label: 'Education', value: 'education', icon: '📚' },
];

export function SelectErrorState() {
  const [category, setCategory] = useState<string | null>(null);

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <Select
        label="Category"
        value={category}
        options={categoryOptions}
        onChange={setCategory}
        error={category === null ? 'Please select a category' : undefined}
        required
      />
    </VStack>
  );
}

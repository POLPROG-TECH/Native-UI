import { useState } from 'react';
import { Select, Text, VStack, type SelectOption } from '@polprog/native-ui';

const categoryOptions: SelectOption<string>[] = [
  { label: 'Food & Drink', value: 'food', icon: '🍕' },
  { label: 'Transport', value: 'transport', icon: '🚗' },
  { label: 'Shopping', value: 'shopping', icon: '🛍️' },
  { label: 'Entertainment', value: 'entertainment', icon: '🎬' },
  { label: 'Health', value: 'health', icon: '💊' },
  { label: 'Education', value: 'education', icon: '📚' },
];

export function SelectDisabled() {
  const [category, setCategory] = useState('food');

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <Select
        label="Category"
        value={category}
        options={categoryOptions}
        onChange={setCategory}
        disabled
      />
      <Text variant="caption" color="textTertiary">
        Disabled selects show the selected value but cannot be changed
      </Text>
    </VStack>
  );
}

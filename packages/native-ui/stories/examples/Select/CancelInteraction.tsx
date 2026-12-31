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

export function SelectCancelInteraction({ onChange }: { onChange?: (value: string) => void }) {
  const [value, setValue] = useState<string | null>(null);

  const handleChange = (nextValue: string) => {
    setValue(nextValue);
    onChange?.(nextValue);
  };

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <Select
        label="Category"
        options={categoryOptions}
        placeholder="Choose a category..."
        value={value}
        onChange={handleChange}
      />
    </VStack>
  );
}

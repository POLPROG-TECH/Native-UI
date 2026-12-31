import { useState } from 'react';
import { Radio, Text, VStack } from '@polprog/native-ui';

const OPTIONS = [
  { value: 'a', label: 'Option A' },
  { value: 'b', label: 'Option B' },
] as const;

type Option = (typeof OPTIONS)[number]['value'];

export function RadioWithoutLabel() {
  const [selected, setSelected] = useState<Option>('b');

  return (
    <VStack gap="md">
      <Text variant="caption" color="textTertiary">
        Used as trailing element in ListItem
      </Text>
      {OPTIONS.map(({ value, label }) => (
        <Radio
          key={value}
          selected={selected === value}
          onPress={() => setSelected(value)}
          accessibilityLabel={label}
        />
      ))}
    </VStack>
  );
}

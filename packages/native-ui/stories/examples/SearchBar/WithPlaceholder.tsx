import { useState } from 'react';
import { SearchBar, Text, VStack } from '@polprog/native-ui';

export function SearchBarWithPlaceholder() {
  const [value, setValue] = useState('');

  return (
    <VStack gap="sm" style={{ maxWidth: 400 }}>
      <SearchBar
        placeholder="Search projects, budgets, entries..."
        value={value}
        onChangeText={setValue}
      />
      <Text variant="caption" color="textTertiary">
        Current value: "{value}"
      </Text>
    </VStack>
  );
}

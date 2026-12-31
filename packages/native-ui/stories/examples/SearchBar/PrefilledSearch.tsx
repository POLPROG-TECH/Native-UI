import { useState } from 'react';
import { SearchBar, Text, VStack } from '@polprog/native-ui';

export function SearchBarPrefilledSearch() {
  const [value, setValue] = useState('office supplies');

  return (
    <VStack gap="sm" style={{ maxWidth: 400 }}>
      <SearchBar value={value} onChangeText={setValue} placeholder="Search..." />
      <Text variant="caption" color="textTertiary">
        Shows clear button when text is present
      </Text>
    </VStack>
  );
}

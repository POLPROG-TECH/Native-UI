import { useState } from 'react';
import { SearchBar, Text, VStack, type SearchBarProps } from '@polprog/native-ui';

export function SearchBarClearInteraction({ onChangeText, ...props }: Partial<SearchBarProps>) {
  const [value, setValue] = useState('');

  const handleChange = (text: string) => {
    setValue(text);
    onChangeText?.(text);
  };

  return (
    <VStack gap="sm" style={{ maxWidth: 400 }}>
      <SearchBar
        placeholder="Search entries..."
        {...props}
        value={value}
        onChangeText={handleChange}
      />
      <Text variant="caption" color="textTertiary">
        Current value: "{value}"
      </Text>
    </VStack>
  );
}

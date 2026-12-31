import { useState } from 'react';
import { SearchBar, Text, VStack } from '@polprog/native-ui';

function DebouncedSearch({ debounceMs, placeholder }: { debounceMs: number; placeholder: string }) {
  const [value, setValue] = useState('');

  return (
    <VStack gap="sm" style={{ maxWidth: 400 }}>
      <SearchBar
        value={value}
        onChangeText={setValue}
        debounceMs={debounceMs}
        placeholder={placeholder}
      />
      <Text variant="caption" color="textTertiary">
        Current value: "{value}"
      </Text>
    </VStack>
  );
}

export function SearchBarCustomDebounce() {
  return (
    <VStack gap="lg">
      <VStack gap="xs">
        <Text variant="labelSmall" color="textTertiary">
          No debounce (0ms)
        </Text>
        <DebouncedSearch debounceMs={0} placeholder="Instant search..." />
      </VStack>
      <VStack gap="xs">
        <Text variant="labelSmall" color="textTertiary">
          Slow debounce (800ms)
        </Text>
        <DebouncedSearch debounceMs={800} placeholder="Slow search..." />
      </VStack>
    </VStack>
  );
}

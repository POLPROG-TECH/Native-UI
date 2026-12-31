import { useState } from 'react';
import { Button, EmptyState, SystemIcon, Text, VStack } from '@polprog/native-ui';

export function EmptyStateAllVariations() {
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="3xl">
      <EmptyState
        icon="📋"
        title="No entries"
        message="Your expense list is empty."
        action={<Button title="Add Entry" size="sm" onPress={() => setLastAction('Add Entry')} />}
      />
      <EmptyState
        icon={({ color, size }) => <SystemIcon name="search" color={color} size={size} />}
        title="No results"
        message="No items match your search."
      />
      <EmptyState icon="✅" title="All done!" message="You've completed all tasks." />
      <EmptyState title="Nothing here" message="Minimal empty state without icon." />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

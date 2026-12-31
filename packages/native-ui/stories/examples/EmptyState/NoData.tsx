import { useState } from 'react';
import { Button, EmptyState, Text } from '@polprog/native-ui';

export function EmptyStateNoData() {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <EmptyState
        icon="📋"
        title="No entries yet"
        message="Start tracking your expenses by adding your first entry."
        action={<Button title="Add Entry" onPress={() => setLastAction('Add Entry')} />}
      />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}

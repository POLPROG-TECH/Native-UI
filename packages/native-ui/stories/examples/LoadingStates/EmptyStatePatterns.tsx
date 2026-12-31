import { useState } from 'react';
import { Button, Card, EmptyState, Text, VStack } from '@polprog/native-ui';

export function LoadingStatesEmptyStatePatterns() {
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="3xl" style={{ maxWidth: 420 }}>
      <Card>
        <EmptyState
          icon="📋"
          title="No entries yet"
          message="Start tracking your expenses by adding your first entry."
          action={<Button title="Add Entry" size="sm" onPress={() => setLastAction('Add Entry')} />}
        />
      </Card>
      <Card>
        <EmptyState
          icon="🔍"
          title="No results"
          message="Try adjusting your filters or search terms."
        />
      </Card>
      <Card>
        <EmptyState
          icon="⚠️"
          title="Connection error"
          message="Please check your internet connection and try again."
          action={
            <Button
              title="Retry"
              variant="outline"
              size="sm"
              onPress={() => setLastAction('Retry')}
            />
          }
        />
      </Card>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

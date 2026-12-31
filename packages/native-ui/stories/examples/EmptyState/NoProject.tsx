import { useState } from 'react';
import { Button, EmptyState, Text } from '@polprog/native-ui';

export function EmptyStateNoProject() {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <EmptyState
        icon="📁"
        title="No active project"
        message="Select or create a project to start tracking expenses."
        action={<Button title="Create Project" onPress={() => setLastAction('Create Project')} />}
      />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}

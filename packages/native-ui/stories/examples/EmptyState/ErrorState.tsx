import { useState } from 'react';
import { Button, EmptyState, SystemIcon, Text } from '@polprog/native-ui';

export function EmptyStateErrorState() {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <EmptyState
        icon={({ color, size }) => <SystemIcon name="alert" color={color} size={size} />}
        title="Something went wrong"
        message="We couldn't load your data. Please check your connection and try again."
        action={
          <Button title="Try Again" variant="outline" onPress={() => setLastAction('Try Again')} />
        }
      />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}

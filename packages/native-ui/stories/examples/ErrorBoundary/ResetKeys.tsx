import { useState } from 'react';
import { Button, ErrorBoundary, Text, VStack } from '@polprog/native-ui';

function Crasher({ label = 'Crash the subtree' }: { label?: string }) {
  const [boom, setBoom] = useState(false);

  if (boom) {
    throw new Error('Boom - this subtree crashed on purpose.');
  }

  return <Button title={label} variant="danger" onPress={() => setBoom(true)} />;
}

export function ErrorBoundaryResetKeys() {
  const [userId, setUserId] = useState(1);

  return (
    <VStack gap="md">
      <Text variant="caption" color="textTertiary">
        Changing the user id resets the boundary even after a crash.
      </Text>
      <ErrorBoundary resetKeys={[userId]}>
        <VStack gap="sm">
          <Text variant="body">Current userId: {userId}</Text>
          <Crasher />
        </VStack>
      </ErrorBoundary>
      <Button title={`Change userId (now ${userId})`} onPress={() => setUserId((n) => n + 1)} />
    </VStack>
  );
}

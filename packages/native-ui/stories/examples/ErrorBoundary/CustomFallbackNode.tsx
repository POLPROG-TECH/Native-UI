import { useState } from 'react';
import { Box, Button, ErrorBoundary, Text } from '@polprog/native-ui';

function Crasher({ label = 'Crash the subtree' }: { label?: string }) {
  const [boom, setBoom] = useState(false);

  if (boom) {
    throw new Error('Boom - this subtree crashed on purpose.');
  }

  return <Button title={label} variant="danger" onPress={() => setBoom(true)} />;
}

export function ErrorBoundaryCustomFallbackNode() {
  return (
    <ErrorBoundary
      fallback={
        <Box p="md" bg="surface" radius="md">
          <Text variant="body" color="error">
            Widget unavailable right now.
          </Text>
        </Box>
      }
    >
      <Crasher label="Crash → show static fallback" />
    </ErrorBoundary>
  );
}

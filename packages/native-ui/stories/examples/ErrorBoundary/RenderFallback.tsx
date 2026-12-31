import { useState } from 'react';
import { Box, Button, ErrorBoundary, Text, VStack } from '@polprog/native-ui';

function Crasher({ label = 'Crash the subtree' }: { label?: string }) {
  const [boom, setBoom] = useState(false);

  if (boom) {
    throw new Error('Boom - this subtree crashed on purpose.');
  }

  return <Button title={label} variant="danger" onPress={() => setBoom(true)} />;
}

export function ErrorBoundaryRenderFallback() {
  return (
    <ErrorBoundary
      renderFallback={(error, reset) => (
        <Box p="md" bg="surface" radius="md">
          <VStack gap="sm">
            <Text variant="label" color="error">
              Oops: {error.message}
            </Text>
            <Button title="Reset and try again" variant="outline" onPress={reset} />
          </VStack>
        </Box>
      )}
    >
      <Crasher label="Crash → use render-prop" />
    </ErrorBoundary>
  );
}

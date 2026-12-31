import { useState } from 'react';
import { Box, Button, ErrorBoundary, Text, VStack } from '@polprog/native-ui';

function Crasher({ label = 'Crash the subtree' }: { label?: string }) {
  const [boom, setBoom] = useState(false);

  if (boom) {
    throw new Error('Boom - this subtree crashed on purpose.');
  }

  return <Button title={label} variant="danger" onPress={() => setBoom(true)} />;
}

export function ErrorBoundaryDefaultFallback() {
  const [report, setReport] = useState('');

  return (
    <>
      <ErrorBoundary onError={(error) => setReport(error.message)}>
        <Box p="lg" bg="surface" radius="lg">
          <VStack gap="md">
            <Text variant="h3">Dashboard widget</Text>
            <Text variant="body" color="textSecondary">
              Click the button to simulate a render-time exception.
            </Text>
            <Crasher />
          </VStack>
        </Box>
      </ErrorBoundary>
      {report !== '' && (
        <Text variant="caption" color="textSecondary">
          onError received: {report}
        </Text>
      )}
    </>
  );
}

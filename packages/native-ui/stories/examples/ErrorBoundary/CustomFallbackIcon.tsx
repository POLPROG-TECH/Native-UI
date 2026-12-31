import { useState } from 'react';
import { Button, ErrorBoundary, SystemIcon } from '@polprog/native-ui';

function Crasher({ label = 'Crash the subtree' }: { label?: string }) {
  const [boom, setBoom] = useState(false);

  if (boom) {
    throw new Error('Boom - this subtree crashed on purpose.');
  }

  return <Button title={label} variant="danger" onPress={() => setBoom(true)} />;
}

export function ErrorBoundaryCustomFallbackIcon() {
  return (
    <ErrorBoundary
      fallbackIcon={({ color, size }) => <SystemIcon name="info" color={color} size={size} />}
    >
      <Crasher label="Crash → fallback with info icon" />
    </ErrorBoundary>
  );
}

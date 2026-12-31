import { useState } from 'react';
import { Button, withErrorBoundary } from '@polprog/native-ui';

function Crasher({ label = 'Crash the subtree' }: { label?: string }) {
  const [boom, setBoom] = useState(false);

  if (boom) {
    throw new Error('Boom - this subtree crashed on purpose.');
  }

  return <Button title={label} variant="danger" onPress={() => setBoom(true)} />;
}

const WrappedWidget = withErrorBoundary(() => <Crasher label="HOC-wrapped widget - crash me" />, {
  fallbackMessage: 'Widget crashed - pulling in the fallback.',
});

export function ErrorBoundaryHOCPattern() {
  return <WrappedWidget />;
}

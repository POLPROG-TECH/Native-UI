import { useEffect, useState } from 'react';
import { Button, Heading, Text, VStack } from '@polprog/native-ui';

const SAVE_DURATION_MS = 2000;

export function LoadingStatesButtonLoading() {
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!loading) {
      return undefined;
    }

    const timer = setTimeout(() => {
      setLoading(false);
      setSaved(true);
    }, SAVE_DURATION_MS);

    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <VStack gap="lg" style={{ maxWidth: 420 }}>
      <Heading level={3}>Button Loading States</Heading>
      <Text variant="body" color="textSecondary">
        Click "Save" to see loading state (2s timer).
      </Text>
      <VStack gap="md">
        <Button title="Save Entry" onPress={() => setLoading(true)} loading={loading} />
        <Button title="Already Loading" onPress={() => setSaved(true)} loading />
        <Button title="Disabled" onPress={() => setSaved(true)} disabled />
      </VStack>
      {saved && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Entry saved.
        </Text>
      )}
    </VStack>
  );
}

import { useState } from 'react';
import { Button, Text, VStack } from '@polprog/native-ui';

export function ButtonHighContrastPreview() {
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="md" style={{ maxWidth: 320 }}>
      {(['primary', 'secondary', 'outline', 'ghost', 'danger'] as const).map((v) => (
        <Button
          key={v}
          title={`${v} button`}
          variant={v}
          onPress={() => setLastAction(`${v} button`)}
        />
      ))}
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

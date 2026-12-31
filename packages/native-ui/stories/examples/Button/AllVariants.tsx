import { useState } from 'react';
import { Button, Text, VStack } from '@polprog/native-ui';

export function ButtonAllVariants() {
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="md" style={{ maxWidth: 300 }}>
      {(['primary', 'secondary', 'outline', 'ghost', 'danger'] as const).map((variant) => (
        <Button
          key={variant}
          title={variant}
          variant={variant}
          onPress={() => setLastAction(variant)}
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

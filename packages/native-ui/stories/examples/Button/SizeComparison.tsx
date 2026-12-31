import { useState } from 'react';
import { Button, HStack, Text, VStack } from '@polprog/native-ui';

export function ButtonSizeComparison() {
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="xl">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <VStack key={size} gap="sm">
          <Text variant="labelSmall" color="textTertiary">
            size="{size}"
          </Text>
          <HStack gap="sm" wrap>
            {(['primary', 'secondary', 'outline', 'ghost', 'danger'] as const).map((variant) => (
              <Button
                key={`${size}-${variant}`}
                title={variant}
                size={size}
                variant={variant}
                onPress={() => setLastAction(variant)}
              />
            ))}
          </HStack>
        </VStack>
      ))}
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

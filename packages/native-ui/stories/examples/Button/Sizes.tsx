import { useState } from 'react';
import { Box, Button, HStack, Text, VStack } from '@polprog/native-ui';

export function ButtonSizes() {
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="md" style={{ alignItems: 'flex-start' }}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <HStack key={size} gap="md" align="center">
          <Box style={{ width: 40 }}>
            <Text variant="caption" color="textTertiary">
              {size}
            </Text>
          </Box>
          <Button
            title={`Size ${size}`}
            size={size}
            onPress={() => setLastAction(`Size ${size}`)}
          />
        </HStack>
      ))}
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

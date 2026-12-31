import { useState } from 'react';
import { Box, Button, HStack, Text, VStack } from '@polprog/native-ui';

export function ButtonInFormContext() {
  const [lastAction, setLastAction] = useState('');

  return (
    <Box p="lg" bg="surface" radius="lg" elevation="sm" style={{ maxWidth: 400 }}>
      <VStack gap="md">
        <Text variant="h2">Edit Profile</Text>
        <Box p="md" bg="surfaceSecondary" radius="sm">
          <Text variant="bodySmall" color="textTertiary">
            Form fields here...
          </Text>
        </Box>
        <HStack gap="sm" justify="flex-end">
          <Button title="Cancel" variant="ghost" onPress={() => setLastAction('Cancel')} />
          <Button title="Save Changes" onPress={() => setLastAction('Save Changes')} />
        </HStack>
      </VStack>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </Box>
  );
}

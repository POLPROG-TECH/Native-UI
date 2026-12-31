import { useState } from 'react';
import { Box, HStack, IconButton, SystemIcon, Text } from '@polprog/native-ui';

export function IconButtonToolbarExample() {
  const [lastAction, setLastAction] = useState('');

  return (
    <Box p="sm" bg="surface" radius="md" elevation="sm" style={{ maxWidth: 360 }}>
      <HStack justify="space-between">
        <HStack gap="xs">
          <IconButton
            icon={<SystemIcon name="chevronLeft" />}
            variant="ghost"
            size="sm"
            accessibilityLabel="Back"
            onPress={() => setLastAction('Back')}
          />
        </HStack>
        <Text variant="label">Document Title</Text>
        <HStack gap="xs">
          <IconButton
            icon={<SystemIcon name="search" />}
            variant="ghost"
            size="sm"
            accessibilityLabel="Search"
            onPress={() => setLastAction('Search')}
          />
          <IconButton
            icon={<SystemIcon name="more" />}
            variant="ghost"
            size="sm"
            accessibilityLabel="More options"
            onPress={() => setLastAction('More options')}
          />
        </HStack>
      </HStack>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </Box>
  );
}

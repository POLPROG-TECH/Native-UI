import { useState } from 'react';
import { Box, ListItem, SystemIcon, Text } from '@polprog/native-ui';

export function ListItemWithSystemIcons() {
  const [lastAction, setLastAction] = useState('');

  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <ListItem
        title="Search"
        icon={({ color, size }) => <SystemIcon name="search" color={color} size={size} />}
        onPress={() => setLastAction('Search')}
      />
      <ListItem
        title="Add account"
        icon={({ color, size }) => <SystemIcon name="plus" color={color} size={size} />}
        onPress={() => setLastAction('Add account')}
      />
      <ListItem
        title="More options"
        icon={({ color, size }) => <SystemIcon name="more" color={color} size={size} />}
        onPress={() => setLastAction('More options')}
      />
      <ListItem
        title="Remove device"
        icon={({ color, size }) => <SystemIcon name="minus" color={color} size={size} />}
        destructive
        onPress={() => setLastAction('Remove device')}
        hideDivider
      />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </Box>
  );
}

import { useState } from 'react';
import { Box, ListItem, Text } from '@polprog/native-ui';

export function ListItemDisabledRows() {
  const [lastAction, setLastAction] = useState('');

  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <ListItem title="Available Feature" onPress={() => setLastAction('Available Feature')} />
      <ListItem
        title="Premium Feature"
        subtitle="Upgrade to unlock"
        disabled
        onPress={() => setLastAction('Premium Feature')}
      />
      <ListItem
        title="Coming Soon"
        subtitle="This feature is not yet available"
        disabled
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

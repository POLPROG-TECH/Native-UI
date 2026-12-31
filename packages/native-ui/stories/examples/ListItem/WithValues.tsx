import { useState } from 'react';
import { Box, ListItem, Text } from '@polprog/native-ui';

export function ListItemWithValues() {
  const [lastAction, setLastAction] = useState('');

  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <ListItem title="Language" value="English" onPress={() => setLastAction('Language')} />
      <ListItem title="Currency" value="EUR (€)" onPress={() => setLastAction('Currency')} />
      <ListItem title="Theme" value="System" onPress={() => setLastAction('Theme')} hideDivider />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </Box>
  );
}

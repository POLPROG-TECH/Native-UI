import { useState } from 'react';
import { Box, SettingsRow, Text } from '@polprog/native-ui';

export function SettingsRowDestructive() {
  const [lastAction, setLastAction] = useState('');

  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <SettingsRow
        label="Sign Out"
        icon="🚪"
        destructive
        onPress={() => setLastAction('Sign Out')}
      />
      <SettingsRow
        label="Delete Account"
        icon="🗑️"
        destructive
        onPress={() => setLastAction('Delete Account')}
        isLast
      />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </Box>
  );
}

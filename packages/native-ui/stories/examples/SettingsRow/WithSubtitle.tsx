import { useState } from 'react';
import { Box, SettingsRow, Text } from '@polprog/native-ui';

export function SettingsRowWithSubtitle() {
  const [lastAction, setLastAction] = useState('');

  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <SettingsRow
        label="Account"
        subtitle="john@example.com"
        icon="👤"
        onPress={() => setLastAction('Account')}
      />
      <SettingsRow
        label="Storage"
        subtitle="2.3 GB of 5 GB used"
        icon="💾"
        onPress={() => setLastAction('Storage')}
      />
      <SettingsRow
        label="Backup"
        subtitle="Last backup: 2 hours ago"
        icon="☁️"
        onPress={() => setLastAction('Backup')}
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

import { useState } from 'react';
import { Box, SettingsRow, Text } from '@polprog/native-ui';

export function SettingsRowDefault() {
  const [lastAction, setLastAction] = useState('');

  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <SettingsRow label="General" icon="⚙️" onPress={() => setLastAction('General')} />
      <SettingsRow label="Notifications" icon="🔔" onPress={() => setLastAction('Notifications')} />
      <SettingsRow label="Appearance" icon="🎨" onPress={() => setLastAction('Appearance')} />
      <SettingsRow label="Privacy" icon="🔒" onPress={() => setLastAction('Privacy')} isLast />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </Box>
  );
}

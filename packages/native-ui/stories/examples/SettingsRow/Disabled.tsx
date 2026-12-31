import { useState } from 'react';
import { Box, SettingsRow, SettingsSwitchRow, Text } from '@polprog/native-ui';

export function SettingsRowDisabled() {
  const [lastAction, setLastAction] = useState('');

  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <SettingsRow
        label="Available Feature"
        icon="✅"
        onPress={() => setLastAction('Available Feature')}
      />
      <SettingsRow
        label="Premium Feature"
        icon="👑"
        subtitle="Upgrade to unlock"
        disabled
        onPress={() => setLastAction('Premium Feature')}
      />
      <SettingsSwitchRow
        label="Beta Features"
        icon="🧪"
        subtitle="Managed by your organization"
        value
        onValueChange={() => undefined}
        disabled
      />
      <SettingsRow label="Coming Soon" icon="🔮" subtitle="Not yet available" disabled isLast />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </Box>
  );
}

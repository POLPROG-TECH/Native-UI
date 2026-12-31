import { useState } from 'react';
import { Box, SettingsRow, Text } from '@polprog/native-ui';

export function SettingsRowWithValue() {
  const [lastAction, setLastAction] = useState('');

  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <SettingsRow
        label="Language"
        icon="🌐"
        value="English"
        onPress={() => setLastAction('Language')}
      />
      <SettingsRow
        label="Currency"
        icon="💱"
        value="EUR (€)"
        onPress={() => setLastAction('Currency')}
      />
      <SettingsRow
        label="Theme"
        icon="🎨"
        value="System"
        onPress={() => setLastAction('Theme')}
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

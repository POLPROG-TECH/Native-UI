import { useState } from 'react';
import { Box, SettingsRow, SystemIcon, Text } from '@polprog/native-ui';

export function SettingsRowWithSystemIcons() {
  const [lastAction, setLastAction] = useState('');

  return (
    <Box bg="surface" radius="lg" style={{ maxWidth: 400, overflow: 'hidden' }}>
      <SettingsRow
        label="Search"
        icon={({ color, size }) => <SystemIcon name="search" color={color} size={size} />}
        onPress={() => setLastAction('Search')}
      />
      <SettingsRow
        label="About"
        icon={({ color, size }) => <SystemIcon name="info" color={color} size={size} />}
        onPress={() => setLastAction('About')}
      />
      <SettingsRow
        label="Folders"
        icon="📁"
        subtitle="Emoji icon (legacy)"
        onPress={() => setLastAction('Folders')}
      />
      <SettingsRow
        label="Remove account"
        icon={({ color, size }) => <SystemIcon name="minus" color={color} size={size} />}
        destructive
        onPress={() => setLastAction('Remove account')}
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

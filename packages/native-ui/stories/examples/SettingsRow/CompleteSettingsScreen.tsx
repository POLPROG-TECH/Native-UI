import { useState, type ReactNode } from 'react';
import { Box, SettingsRow, SettingsSwitchRow, Text, VStack } from '@polprog/native-ui';

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <VStack gap="xs">
      <Text variant="label" color="textTertiary" style={{ paddingLeft: 16 }}>
        {title}
      </Text>
      <Box bg="surface" radius="lg" style={{ overflow: 'hidden' }}>
        {children}
      </Box>
    </VStack>
  );
}

export function SettingsRowCompleteSettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifs, setNotifs] = useState(true);
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <VStack gap="lg" style={{ maxWidth: 400 }}>
        <Text variant="h2">Settings</Text>

        <Group title="ACCOUNT">
          <SettingsRow
            label="Profile"
            icon="👤"
            subtitle="John Doe"
            onPress={() => setLastAction('Profile')}
          />
          <SettingsRow
            label="Subscription"
            icon="⭐"
            value="Pro"
            onPress={() => setLastAction('Subscription')}
            isLast
          />
        </Group>

        <Group title="PREFERENCES">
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
          <SettingsSwitchRow
            label="Dark Mode"
            icon="🌙"
            value={darkMode}
            onValueChange={setDarkMode}
          />
          <SettingsSwitchRow
            label="Notifications"
            icon="🔔"
            value={notifs}
            onValueChange={setNotifs}
            isLast
          />
        </Group>

        <Group title="SUPPORT">
          <SettingsRow label="Help Center" icon="❓" onPress={() => setLastAction('Help Center')} />
          <SettingsRow label="Contact Us" icon="✉️" onPress={() => setLastAction('Contact Us')} />
          <SettingsRow
            label="Rate App"
            icon="⭐"
            onPress={() => setLastAction('Rate App')}
            isLast
          />
        </Group>

        <Box bg="surface" radius="lg" style={{ overflow: 'hidden' }}>
          <SettingsRow
            label="Sign Out"
            icon="🚪"
            destructive
            onPress={() => setLastAction('Sign Out')}
            isLast
          />
        </Box>
      </VStack>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}

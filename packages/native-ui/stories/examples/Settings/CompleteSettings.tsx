import { useState } from 'react';
import { Text as RNText } from 'react-native';
import {
  Avatar,
  ListHeader,
  ListItem,
  ListSection,
  ListSwitchItem,
  Text,
  useTheme,
  VStack,
} from '@polprog/native-ui';

const EmojiIcon = ({ children }: { children: string }) => {
  const theme = useTheme();

  return (
    <RNText
      style={{
        fontSize: 20,
        width: 36,
        height: 36,
        lineHeight: 36,
        textAlign: 'center',
        backgroundColor: theme.colors.surfaceSecondary,
        borderRadius: 10,
        overflow: 'hidden',
      }}
    >
      {children}
    </RNText>
  );
};

export function SettingsCompleteSettings() {
  const [lastAction, setLastAction] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [haptics, setHaptics] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [biometrics, setBiometrics] = useState(false);

  return (
    <VStack gap="lg" style={{ maxWidth: 420 }}>
      <ListHeader title="Settings" subtitle="Manage your application preferences" />

      <ListSection title="Account">
        <ListItem
          title="John Doe"
          subtitle="john.doe@company.com"
          icon={<Avatar name="John Doe" size="md" />}
          onPress={() => setLastAction('John Doe')}
        />
        <ListItem
          title="Subscription"
          value="Premium"
          icon={<EmojiIcon>⭐</EmojiIcon>}
          onPress={() => setLastAction('Subscription')}
          hideDivider
        />
      </ListSection>

      <ListSection title="Appearance">
        <ListSwitchItem
          label="Dark Mode"
          icon={<EmojiIcon>🌙</EmojiIcon>}
          value={darkMode}
          onValueChange={setDarkMode}
        />
        <ListItem
          title="Color Theme"
          value="Indigo"
          icon={<EmojiIcon>🎨</EmojiIcon>}
          onPress={() => setLastAction('Color Theme')}
        />
        <ListSwitchItem
          label="Haptic Feedback"
          icon={<EmojiIcon>📳</EmojiIcon>}
          value={haptics}
          onValueChange={setHaptics}
          hideDivider
        />
      </ListSection>

      <ListSection title="Notifications">
        <ListSwitchItem
          label="Push Notifications"
          icon={<EmojiIcon>🔔</EmojiIcon>}
          value={notifications}
          onValueChange={setNotifications}
        />
        <ListItem
          title="Notification Sound"
          value="Default"
          icon={<EmojiIcon>🔊</EmojiIcon>}
          onPress={() => setLastAction('Notification Sound')}
          hideDivider
        />
      </ListSection>

      <ListSection title="Security">
        <ListSwitchItem
          label="Biometric Lock"
          icon={<EmojiIcon>🔐</EmojiIcon>}
          value={biometrics}
          onValueChange={setBiometrics}
          subtitle="Use Face ID or fingerprint"
        />
        <ListItem
          title="Change PIN"
          icon={<EmojiIcon>🔢</EmojiIcon>}
          onPress={() => setLastAction('Change PIN')}
          hideDivider
        />
      </ListSection>

      <ListSection title="Data" footer="Exported data will be saved as CSV.">
        <ListItem
          title="Export Data"
          icon={<EmojiIcon>📤</EmojiIcon>}
          onPress={() => setLastAction('Export Data')}
        />
        <ListItem
          title="Import Data"
          icon={<EmojiIcon>📥</EmojiIcon>}
          onPress={() => setLastAction('Import Data')}
          hideDivider
        />
      </ListSection>

      <ListSection title="About">
        <ListItem title="Version" value="1.2.0 (42)" />
        <ListItem
          title="Rate the App"
          icon={<EmojiIcon>⭐</EmojiIcon>}
          onPress={() => setLastAction('Rate the App')}
        />
        <ListItem
          title="Send Feedback"
          icon={<EmojiIcon>💬</EmojiIcon>}
          onPress={() => setLastAction('Send Feedback')}
          hideDivider
        />
      </ListSection>

      <ListSection>
        <ListItem title="Sign Out" destructive onPress={() => setLastAction('Sign Out')} />
        <ListItem
          title="Delete Account"
          destructive
          onPress={() => setLastAction('Delete Account')}
          hideDivider
        />
      </ListSection>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

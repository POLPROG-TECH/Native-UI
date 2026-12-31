import { useState } from 'react';
import {
  Avatar,
  Badge,
  ListHeader,
  ListItem,
  ListSection,
  ListSwitchItem,
  Text,
  VStack,
} from '@polprog/native-ui';

export function ListsAndDataSettingsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="lg" style={{ maxWidth: 420 }}>
      <ListHeader title="Settings" />
      <ListSection title="Account">
        <ListItem
          title="Profile"
          subtitle="John Doe"
          icon={<Avatar name="John Doe" size="sm" />}
          onPress={() => setLastAction('Profile')}
        />
        <ListItem
          title="Subscription"
          value="Premium"
          onPress={() => setLastAction('Subscription')}
        />
        <ListItem
          title="Notifications"
          trailing={<Badge count={3} />}
          onPress={() => setLastAction('Notifications')}
          hideDivider
        />
      </ListSection>
      <ListSection title="Preferences">
        <ListSwitchItem label="Dark Mode" value={darkMode} onValueChange={setDarkMode} />
        <ListItem title="Currency" value="EUR (€)" onPress={() => setLastAction('Currency')} />
        <ListItem
          title="Language"
          value="English"
          onPress={() => setLastAction('Language')}
          hideDivider
        />
      </ListSection>
      <ListSection title="Danger Zone" footer="This cannot be undone.">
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

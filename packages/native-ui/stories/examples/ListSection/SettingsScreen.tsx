import { useState } from 'react';
import { ListItem, ListSection, ListSwitchItem, Text, VStack } from '@polprog/native-ui';

export function ListSectionSettingsScreen() {
  const [highContrast, setHighContrast] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailDigest, setEmailDigest] = useState(false);
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="lg" style={{ maxWidth: 400 }}>
      <ListSection title="Appearance">
        <ListItem title="Theme" value="System" onPress={() => setLastAction('Theme')} />
        <ListItem
          title="Color Preset"
          value="Default"
          onPress={() => setLastAction('Color Preset')}
        />
        <ListSwitchItem
          label="High Contrast"
          value={highContrast}
          onValueChange={setHighContrast}
          hideDivider
        />
      </ListSection>
      <ListSection title="Notifications">
        <ListSwitchItem
          label="Push Notifications"
          value={pushNotifications}
          onValueChange={setPushNotifications}
        />
        <ListSwitchItem
          label="Email Digest"
          value={emailDigest}
          onValueChange={setEmailDigest}
          hideDivider
        />
      </ListSection>
      <ListSection title="Danger Zone" footer="This action cannot be undone.">
        <ListItem
          title="Reset All Data"
          destructive
          onPress={() => setLastAction('Reset All Data')}
        />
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

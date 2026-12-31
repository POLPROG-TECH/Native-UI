import { useState } from 'react';
import { Text as RNText, View } from 'react-native';
import { Badge, HStack, IconButton, Text } from '@polprog/native-ui';

export function BadgeOnIconButton() {
  const [lastAction, setLastAction] = useState('');

  return (
    <>
      <HStack gap="xl">
        <View style={{ position: 'relative' }}>
          <IconButton
            icon={<RNText style={{ fontSize: 20 }}>🔔</RNText>}
            accessibilityLabel="Notifications"
            onPress={() => setLastAction('Notifications')}
          />
          <View style={{ position: 'absolute', top: -4, right: -4 }}>
            <Badge count={3} />
          </View>
        </View>
        <View style={{ position: 'relative' }}>
          <IconButton
            icon={<RNText style={{ fontSize: 20 }}>✉️</RNText>}
            accessibilityLabel="Messages"
            onPress={() => setLastAction('Messages')}
          />
          <View style={{ position: 'absolute', top: -4, right: -4 }}>
            <Badge count={12} variant="primary" />
          </View>
        </View>
        <View style={{ position: 'relative' }}>
          <IconButton
            icon={<RNText style={{ fontSize: 20 }}>⚙️</RNText>}
            accessibilityLabel="Settings"
            onPress={() => setLastAction('Settings')}
          />
          <View style={{ position: 'absolute', top: -4, right: -4 }}>
            <Badge />
          </View>
        </View>
      </HStack>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}

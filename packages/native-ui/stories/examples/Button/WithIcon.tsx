import { useState } from 'react';
import { Text as RNText } from 'react-native';
import { Button, SystemIcon, Text, useTheme, VStack } from '@polprog/native-ui';

export function ButtonWithIcon() {
  const { colors, iconSize } = useTheme();
  const [lastAction, setLastAction] = useState('');

  return (
    <VStack gap="md" style={{ alignItems: 'flex-start' }}>
      <Button
        title="Add Item"
        icon={<SystemIcon name="plus" color={colors.onPrimary} size={iconSize.sm} />}
        onPress={() => setLastAction('Add Item')}
      />
      <Button
        title="Delete"
        variant="danger"
        icon={<RNText style={{ fontSize: 16 }}>🗑️</RNText>}
        onPress={() => setLastAction('Delete')}
      />
      <Button
        title="Settings"
        variant="outline"
        icon={<RNText style={{ fontSize: 16 }}>⚙️</RNText>}
        onPress={() => setLastAction('Settings')}
      />
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

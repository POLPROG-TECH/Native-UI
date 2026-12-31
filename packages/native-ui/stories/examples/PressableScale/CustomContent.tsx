import { useState } from 'react';
import { Text as RNText, View } from 'react-native';
import { PressableScale, Text, useTheme, VStack } from '@polprog/native-ui';

export function PressableScaleCustomContent() {
  const [lastAction, setLastAction] = useState('');

  const theme = useTheme();

  return (
    <VStack gap="md" style={{ maxWidth: 320 }}>
      <PressableScale onPress={() => setLastAction('Pressable Card')}>
        <View
          style={{
            backgroundColor: theme.colors.surface,
            borderRadius: 14,
            padding: 16,
            borderWidth: 1,
            borderColor: theme.colors.border,
          }}
        >
          <RNText style={{ fontSize: 16, fontWeight: '600', color: theme.colors.textPrimary }}>
            Pressable Card
          </RNText>
          <RNText style={{ fontSize: 13, color: theme.colors.textSecondary, marginTop: 4 }}>
            Tap this card to see the scale animation. Works with any content.
          </RNText>
        </View>
      </PressableScale>
      <PressableScale onPress={() => setLastAction('Disabled')} disabled>
        <View
          style={{
            backgroundColor: theme.colors.surfaceSecondary,
            borderRadius: 14,
            padding: 16,
            opacity: 0.5,
          }}
        >
          <RNText style={{ fontSize: 16, fontWeight: '600', color: theme.colors.textPrimary }}>
            Disabled
          </RNText>
          <RNText style={{ fontSize: 13, color: theme.colors.textSecondary, marginTop: 4 }}>
            This item is not pressable.
          </RNText>
        </View>
      </PressableScale>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </VStack>
  );
}

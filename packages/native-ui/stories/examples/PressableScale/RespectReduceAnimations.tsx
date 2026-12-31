import { useState } from 'react';
import { Text as RNText, View } from 'react-native';
import { PressableScale, Text, useTheme, VStack } from '@polprog/native-ui';

export function PressableScaleRespectReduceAnimations() {
  const [lastAction, setLastAction] = useState('');

  const theme = useTheme();

  return (
    <VStack gap="md" style={{ maxWidth: 360 }}>
      <PressableScale onPress={() => setLastAction('Default')}>
        <View style={{ backgroundColor: theme.colors.primaryLight, padding: 14, borderRadius: 10 }}>
          <RNText style={{ color: theme.colors.primaryText, fontWeight: '600' }}>
            Default (respects reduce-motion)
          </RNText>
        </View>
      </PressableScale>
      <PressableScale
        onPress={() => setLastAction('Forced animation')}
        respectReduceAnimations={false}
      >
        <View style={{ backgroundColor: theme.colors.textPrimary, padding: 14, borderRadius: 10 }}>
          <RNText style={{ color: theme.colors.background, fontWeight: '600' }}>
            Forced animation (ignores the setting)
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

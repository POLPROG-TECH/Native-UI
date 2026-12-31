import { useState } from 'react';
import { Text as RNText, View } from 'react-native';
import { HStack, PressableScale, Text, useTheme } from '@polprog/native-ui';

export function PressableScaleScaleValues() {
  const [lastAction, setLastAction] = useState('');

  const theme = useTheme();

  return (
    <>
      <HStack gap="md" wrap>
        {[0.9, 0.93, 0.95, 0.97, 0.99].map((scale) => (
          <PressableScale
            key={scale}
            scaleTo={scale}
            onPress={() => setLastAction(`scale ${scale}`)}
          >
            <View
              style={{
                backgroundColor: theme.colors.primaryLight,
                paddingHorizontal: 20,
                paddingVertical: 12,
                borderRadius: 10,
              }}
            >
              <RNText style={{ color: theme.colors.primaryText, fontSize: 13, fontWeight: '600' }}>
                {scale}
              </RNText>
            </View>
          </PressableScale>
        ))}
      </HStack>
      {lastAction !== '' && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Pressed: {lastAction}
        </Text>
      )}
    </>
  );
}

import { useState } from 'react';
import { Text as RNText, View } from 'react-native';
import { PressableScale, Text, useTheme, type PressableScaleProps } from '@polprog/native-ui';

export function PressableScalePlayground({
  scaleTo = 0.97,
  onPress,
  ...props
}: Partial<PressableScaleProps>) {
  const [presses, setPresses] = useState(0);
  const theme = useTheme();

  return (
    <>
      <PressableScale
        {...props}
        scaleTo={scaleTo}
        onPress={(event) => {
          setPresses((count) => count + 1);
          onPress?.(event);
        }}
      >
        <View
          style={{
            backgroundColor: theme.colors.primaryLight,
            paddingHorizontal: 24,
            paddingVertical: 14,
            borderRadius: 12,
          }}
        >
          <RNText
            style={{
              color: theme.colors.primaryText,
              fontSize: 15,
              fontWeight: '600',
              textAlign: 'center',
            }}
          >
            Press me (scale to {scaleTo})
          </RNText>
        </View>
      </PressableScale>
      {presses > 0 && (
        <Text variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
          Presses: {presses}
        </Text>
      )}
    </>
  );
}

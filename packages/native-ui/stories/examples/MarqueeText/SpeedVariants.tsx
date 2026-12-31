import type { ReactNode } from 'react';
import { View } from 'react-native';
import { MarqueeText, Text, useTheme, VStack } from '@polprog/native-ui';

const Frame = ({ children }: { children: ReactNode }) => {
  const theme = useTheme();

  return (
    <View
      style={{
        width: 240,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface,
      }}
    >
      {children}
    </View>
  );
};

export function MarqueeTextSpeedVariants() {
  return (
    <VStack gap="md">
      {[20, 40, 80].map((speed) => (
        <VStack key={speed} gap="xs">
          <Text variant="caption" color="textTertiary">
            speed: {speed} px/s
          </Text>
          <Frame>
            <MarqueeText
              text="The quick brown fox jumps over the lazy dog many, many times"
              speed={speed}
              style={{ fontSize: 15 }}
            />
          </Frame>
        </VStack>
      ))}
    </VStack>
  );
}

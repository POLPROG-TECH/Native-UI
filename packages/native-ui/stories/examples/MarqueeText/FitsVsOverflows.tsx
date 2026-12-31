import type { ReactNode } from 'react';
import { View } from 'react-native';
import { MarqueeText, Text, useTheme, VStack } from '@polprog/native-ui';

const Frame = ({ children }: { children: ReactNode }) => {
  const theme = useTheme();

  return (
    <View
      style={{
        width: 200,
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

export function MarqueeTextFitsVsOverflows() {
  return (
    <VStack gap="md">
      <VStack gap="xs">
        <Text variant="caption" color="textTertiary">
          Fits - stays static
        </Text>
        <Frame>
          <MarqueeText text="Short title" style={{ fontSize: 15 }} />
        </Frame>
      </VStack>
      <VStack gap="xs">
        <Text variant="caption" color="textTertiary">
          Overflows - scrolls automatically
        </Text>
        <Frame>
          <MarqueeText
            text="This title definitely does not fit inside the container and will start scrolling"
            style={{ fontSize: 15 }}
          />
        </Frame>
      </VStack>
    </VStack>
  );
}

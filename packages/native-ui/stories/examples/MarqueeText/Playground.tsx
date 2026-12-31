import type { ReactNode } from 'react';
import { View } from 'react-native';
import { MarqueeText, useTheme, type MarqueeTextProps } from '@polprog/native-ui';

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

export function MarqueeTextPlayground(props: Partial<MarqueeTextProps>) {
  const theme = useTheme();

  return (
    <Frame>
      <MarqueeText
        text="This is a fairly long title that will scroll horizontally inside the fixed-width frame"
        speed={30}
        pauseDuration={2000}
        gap={40}
        {...props}
        style={{ fontSize: 15, color: theme.colors.textPrimary }}
      />
    </Frame>
  );
}

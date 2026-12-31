import { View } from 'react-native';
import { Text, useTheme, VStack, type TextProps } from '@polprog/native-ui';

const AlignmentRow = ({ align, label }: { align: TextProps['align']; label: string }) => {
  const theme = useTheme();

  return (
    <View
      style={{
        backgroundColor: theme.colors.surfaceSecondary,
        padding: 12,
        borderRadius: theme.borderRadius.sm,
      }}
    >
      <Text align={align}>{label}</Text>
    </View>
  );
};

export function TextAlignment() {
  return (
    <VStack gap="md" style={{ maxWidth: 400 }}>
      <AlignmentRow align="left" label="Left aligned (default)" />
      <AlignmentRow align="center" label="Center aligned" />
      <AlignmentRow align="right" label="Right aligned" />
    </VStack>
  );
}

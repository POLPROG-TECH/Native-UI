import { Text as RNText, View } from 'react-native';
import { Box, getContrastText, HStack, useTheme, VStack } from '@polprog/native-ui';

const Placeholder = ({ label, color }: { label: string; color?: string }) => {
  const theme = useTheme();
  const bg = color ?? theme.colors.primaryLight;
  const ink = color ? getContrastText(bg) : theme.colors.primaryText;

  return (
    <View
      style={{ backgroundColor: bg, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 }}
    >
      <RNText style={{ color: ink, fontSize: 13, fontWeight: '600' }}>{label}</RNText>
    </View>
  );
};

export function StackNestedStacks() {
  const theme = useTheme();

  return (
    <Box p="lg" bg="surface" radius="lg" elevation="sm" style={{ maxWidth: 400 }}>
      <VStack gap="md">
        <RNText style={{ fontSize: 18, fontWeight: '700', color: theme.colors.textPrimary }}>
          Form Layout
        </RNText>
        <Box p="md" bg="surfaceSecondary" radius="md">
          <RNText style={{ fontSize: 14, color: theme.colors.textSecondary }}>
            Input placeholder
          </RNText>
        </Box>
        <Box p="md" bg="surfaceSecondary" radius="md">
          <RNText style={{ fontSize: 14, color: theme.colors.textSecondary }}>
            Input placeholder
          </RNText>
        </Box>
        <HStack gap="sm" justify="flex-end">
          <Placeholder label="Cancel" color={theme.colors.textSecondary} />
          <Placeholder label="Submit" />
        </HStack>
      </VStack>
    </Box>
  );
}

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

export function StackHStackJustify() {
  const theme = useTheme();

  return (
    <VStack gap="lg" style={{ maxWidth: 500 }}>
      {(['flex-start', 'center', 'flex-end', 'space-between', 'space-around'] as const).map(
        (justify) => (
          <Box key={justify} p="sm" bg="surfaceSecondary" radius="sm">
            <RNText
              style={{
                fontSize: 11,
                color: theme.colors.textSecondary,
                marginBottom: 8,
                fontFamily: 'monospace',
              }}
            >
              justify="{justify}"
            </RNText>
            <HStack gap="sm" justify={justify}>
              <Placeholder label="A" />
              <Placeholder label="B" color={theme.colors.success} />
              <Placeholder label="C" color={theme.colors.warning} />
            </HStack>
          </Box>
        ),
      )}
    </VStack>
  );
}

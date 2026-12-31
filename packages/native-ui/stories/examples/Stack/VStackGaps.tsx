import { Text as RNText, View } from 'react-native';
import { getContrastText, HStack, useTheme, VStack } from '@polprog/native-ui';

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

export function StackVStackGaps() {
  const theme = useTheme();

  return (
    <HStack gap="3xl" align="flex-start" wrap>
      {(['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const).map((gap) => (
        <VStack key={gap} gap={gap}>
          <RNText
            style={{
              fontSize: 12,
              fontWeight: '600',
              color: theme.colors.primaryText,
              marginBottom: 4,
              fontFamily: 'monospace',
            }}
          >
            gap="{gap}"
          </RNText>
          <Placeholder label="A" />
          <Placeholder label="B" />
          <Placeholder label="C" />
        </VStack>
      ))}
    </HStack>
  );
}

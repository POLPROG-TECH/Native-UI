import { Text as RNText, View } from 'react-native';
import { getContrastText, useTheme, VStack } from '@polprog/native-ui';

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

export function StackVStackBasic() {
  const theme = useTheme();

  return (
    <VStack gap="md" style={{ maxWidth: 300 }}>
      <Placeholder label="Item 1" />
      <Placeholder label="Item 2" color={theme.colors.success} />
      <Placeholder label="Item 3" color={theme.colors.warning} />
    </VStack>
  );
}

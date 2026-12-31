import { Text as RNText, View } from 'react-native';
import { getContrastText, HStack, useTheme } from '@polprog/native-ui';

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

export function StackHStackBasic() {
  const theme = useTheme();

  return (
    <HStack gap="md">
      <Placeholder label="Left" />
      <Placeholder label="Center" color={theme.colors.success} />
      <Placeholder label="Right" color={theme.colors.warning} />
    </HStack>
  );
}

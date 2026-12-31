import { Text as RNText, View } from 'react-native';
import { Box, HStack, useTheme } from '@polprog/native-ui';

interface TileProps {
  label: string;
  fill: string;
  ink: string;
  height: number;
}

const Tile = ({ label, fill, ink, height }: TileProps) => (
  <View style={{ backgroundColor: fill, borderRadius: 6, padding: 8, height }}>
    <RNText style={{ color: ink, fontSize: 12 }}>{label}</RNText>
  </View>
);

export function StackHStackAlign() {
  const theme = useTheme();

  return (
    <HStack gap="xl" align="flex-start" wrap>
      {(['flex-start', 'center', 'flex-end', 'stretch'] as const).map((align) => (
        <Box key={align} p="sm" bg="surfaceSecondary" radius="sm" style={{ height: 120 }}>
          <RNText
            style={{
              fontSize: 11,
              color: theme.colors.textSecondary,
              marginBottom: 8,
              fontFamily: 'monospace',
            }}
          >
            align="{align}"
          </RNText>
          <HStack gap="sm" align={align} style={{ flex: 1 }}>
            <Tile label="S" fill={theme.colors.primary} ink={theme.colors.onPrimary} height={30} />
            <Tile label="M" fill={theme.colors.success} ink={theme.colors.onSuccess} height={50} />
            <Tile label="L" fill={theme.colors.warning} ink={theme.colors.onWarning} height={70} />
          </HStack>
        </Box>
      ))}
    </HStack>
  );
}

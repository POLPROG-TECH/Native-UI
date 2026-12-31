import { View } from 'react-native';
import { Text, useTheme, VStack } from '@polprog/native-ui';

export function ElevationRadiusScale() {
  const theme = useTheme();

  return (
    <VStack gap="md">
      <Text variant="body" color="textSecondary">
        The radius scale maps to semantic token keys. Components default to `md` unless stated
        otherwise.
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
        {Object.entries(theme.borderRadius).map(([name, radius]) => (
          <View key={name} style={{ alignItems: 'center', width: 120 }}>
            <View
              style={{
                width: 96,
                height: 96,
                backgroundColor: theme.colors.primaryLight,
                borderRadius: radius,
                borderWidth: 1,
                borderColor: theme.colors.primary,
                marginBottom: 8,
              }}
            />
            <Text variant="label">{name}</Text>
            <Text variant="caption" color="textSecondary">
              {radius}px
            </Text>
          </View>
        ))}
      </View>
    </VStack>
  );
}

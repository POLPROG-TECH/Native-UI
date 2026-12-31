import { View } from 'react-native';
import { ScreenContainer, Text, useTheme } from '@polprog/native-ui';

export function ScreenContainerNoPadding() {
  const theme = useTheme();

  return (
    <View
      style={{
        height: 300,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 14,
        overflow: 'hidden',
      }}
    >
      <ScreenContainer padded={false}>
        <View
          style={{
            backgroundColor: theme.colors.surfaceSecondary,
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text variant="body" color="primary">
            Edge-to-edge content (padded=false)
          </Text>
        </View>
      </ScreenContainer>
    </View>
  );
}

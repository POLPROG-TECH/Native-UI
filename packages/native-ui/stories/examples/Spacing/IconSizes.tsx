import { Text as RNText, View } from 'react-native';
import { iconSize, useTheme } from '@polprog/native-ui';

export function SpacingIconSizes() {
  const theme = useTheme();

  return (
    <View>
      <RNText style={{ fontSize: 14, color: theme.colors.textSecondary, marginBottom: 20 }}>
        Standardized icon sizes for consistent visual weight.
      </RNText>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 24 }}>
        {Object.entries(iconSize).map(([name, value]) => (
          <View key={name} style={{ alignItems: 'center' }}>
            <View
              style={{
                width: value,
                height: value,
                backgroundColor: theme.colors.primary,
                borderRadius: value / 4,
                marginBottom: 8,
              }}
            />
            <RNText
              style={{
                fontSize: 13,
                fontWeight: '600',
                fontFamily: 'monospace',
                color: theme.colors.textPrimary,
              }}
            >
              {name}
            </RNText>
            <RNText style={{ fontSize: 11, color: theme.colors.textSecondary }}>{value}px</RNText>
          </View>
        ))}
      </View>
    </View>
  );
}

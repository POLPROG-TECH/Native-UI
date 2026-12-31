import { Text as RNText, View } from 'react-native';
import { borderRadius, useTheme } from '@polprog/native-ui';

const TILE_SIZE = 64;

const RadiusPreview = ({ name, value }: { name: string; value: number }) => {
  const theme = useTheme();

  return (
    <View style={{ alignItems: 'center', marginRight: 20, marginBottom: 16 }}>
      <View
        style={{
          width: TILE_SIZE,
          height: TILE_SIZE,
          backgroundColor: theme.colors.primaryLight,
          borderWidth: 2,
          borderColor: theme.colors.primary,
          borderRadius: Math.min(value, TILE_SIZE / 2),
          marginBottom: 8,
        }}
      />
      <RNText
        style={{
          fontSize: 13,
          fontWeight: '600',
          color: theme.colors.textPrimary,
          fontFamily: 'monospace',
        }}
      >
        {name}
      </RNText>
      <RNText style={{ fontSize: 11, color: theme.colors.textSecondary }}>
        {value === borderRadius.full ? `${value} (full)` : `${value}px`}
      </RNText>
    </View>
  );
};

export function SpacingBorderRadiusScale() {
  const theme = useTheme();

  return (
    <View>
      <RNText style={{ fontSize: 14, color: theme.colors.textSecondary, marginBottom: 20 }}>
        Border radius tokens from subtle rounding to fully circular.
      </RNText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {Object.entries(borderRadius).map(([name, value]) => (
          <RadiusPreview key={name} name={name} value={value} />
        ))}
      </View>
    </View>
  );
}

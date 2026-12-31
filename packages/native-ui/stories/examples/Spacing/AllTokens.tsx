import { Text as RNText, View } from 'react-native';
import {
  borderRadius,
  duration,
  iconSize,
  opacity,
  spacing,
  useTheme,
  zIndex,
} from '@polprog/native-ui';

const TokenTable = ({ title, data }: { title: string; data: Record<string, number> }) => {
  const theme = useTheme();

  return (
    <View style={{ marginBottom: 32 }}>
      <RNText
        style={{
          fontSize: 18,
          fontWeight: '700',
          marginBottom: 12,
          color: theme.colors.textPrimary,
        }}
      >
        {title}
      </RNText>
      <View
        style={{
          borderWidth: 1,
          borderColor: theme.colors.border,
          borderRadius: 10,
          overflow: 'hidden',
        }}
      >
        {Object.entries(data).map(([name, value], index) => (
          <View
            key={name}
            style={{
              flexDirection: 'row',
              paddingHorizontal: 16,
              paddingVertical: 10,
              backgroundColor:
                index % 2 === 0 ? theme.colors.surface : theme.colors.surfaceSecondary,
              borderBottomWidth: 1,
              borderBottomColor: theme.colors.divider,
            }}
          >
            <RNText
              style={{
                flex: 1,
                fontSize: 13,
                fontWeight: '500',
                color: theme.colors.textPrimary,
                fontFamily: 'monospace',
              }}
            >
              {name}
            </RNText>
            <RNText
              style={{ fontSize: 13, color: theme.colors.textSecondary, fontFamily: 'monospace' }}
            >
              {value}
            </RNText>
          </View>
        ))}
      </View>
    </View>
  );
};

export function SpacingAllTokens() {
  return (
    <View>
      <TokenTable title="Spacing" data={spacing} />
      <TokenTable title="Border Radius" data={borderRadius} />
      <TokenTable title="Icon Size" data={iconSize} />
      <TokenTable title="Duration (ms)" data={duration} />
      <TokenTable title="Z-Index" data={zIndex} />
      <TokenTable title="Opacity" data={opacity} />
    </View>
  );
}

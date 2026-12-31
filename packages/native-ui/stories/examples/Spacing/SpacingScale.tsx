import { Text as RNText, View } from 'react-native';
import { spacing, useTheme } from '@polprog/native-ui';

const SpacingBar = ({ name, value }: { name: string; value: number }) => {
  const theme = useTheme();

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
      <RNText
        style={{
          width: 50,
          flexShrink: 1,
          fontSize: 13,
          fontWeight: '500',
          color: theme.colors.textPrimary,
          fontFamily: 'monospace',
        }}
      >
        {name}
      </RNText>
      <RNText
        style={{
          width: 50,
          flexShrink: 1,
          fontSize: 12,
          color: theme.colors.textSecondary,
          textAlign: 'right',
          marginRight: 12,
        }}
      >
        {value}px
      </RNText>
      <View
        style={{
          width: value * 4,
          height: 24,
          backgroundColor: theme.colors.primary,
          borderRadius: 4,
          opacity: 0.8,
          minWidth: 4,
        }}
      />
    </View>
  );
};

export function SpacingScaleExample() {
  const theme = useTheme();

  return (
    <View>
      <RNText style={{ fontSize: 14, color: theme.colors.textSecondary, marginBottom: 20 }}>
        Visual representation of the spacing scale. Bar width is 4× the token value for visibility.
      </RNText>
      {Object.entries(spacing).map(([name, value]) => (
        <SpacingBar key={name} name={name} value={value} />
      ))}
    </View>
  );
}

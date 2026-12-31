import { Text as RNText, View } from 'react-native';
import { resolveColorScheme, useTheme } from '@polprog/native-ui';

export function ColorsChartColors() {
  const theme = useTheme();
  const light = resolveColorScheme({
    isDark: false,
    preset: 'default',
    fontColor: 'default',
    highContrast: false,
    customAccent: null,
  });

  return (
    <View>
      <RNText style={{ fontSize: 14, color: theme.colors.textSecondary, marginBottom: 16 }}>
        {light.chart.length} colors for data series. Some of them look alike to people with color
        blindness, so give every series a label, a shape or a pattern as well.
      </RNText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {light.chart.map((color, i) => (
          <View key={color} style={{ alignItems: 'center' }}>
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 10,
                backgroundColor: color,
                marginBottom: 4,
              }}
            />
            <RNText
              style={{ fontSize: 10, color: theme.colors.textSecondary, fontFamily: 'monospace' }}
            >
              {color}
            </RNText>
            <RNText style={{ fontSize: 10, color: theme.colors.textTertiary }}>chart[{i}]</RNText>
          </View>
        ))}
      </View>
    </View>
  );
}

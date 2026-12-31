import { Text as RNText, View } from 'react-native';
import { resolveColorScheme, THEME_PRESETS, useTheme } from '@polprog/native-ui';

const FILLS = [
  { fill: 'primary', ink: 'onPrimary' },
  { fill: 'success', ink: 'onSuccess' },
  { fill: 'warning', ink: 'onWarning' },
  { fill: 'error', ink: 'onError' },
  { fill: 'info', ink: 'onInfo' },
] as const;

const PANE = { flexGrow: 1, flexShrink: 1, flexBasis: 320 } as const;

const PresetCard = ({ preset, isDark }: { preset: string; isDark: boolean }) => {
  const scheme = resolveColorScheme({
    isDark,
    preset,
    fontColor: 'default',
    highContrast: false,
    customAccent: null,
  });

  return (
    <View
      style={{
        backgroundColor: scheme.background,
        borderRadius: 14,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: scheme.border,
      }}
    >
      <RNText
        style={{ fontSize: 16, fontWeight: '700', color: scheme.textPrimary, marginBottom: 12 }}
      >
        {preset} ({isDark ? 'dark' : 'light'})
      </RNText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {FILLS.map(({ fill, ink }) => (
          <View
            key={fill}
            style={{
              backgroundColor: scheme[fill],
              borderRadius: 8,
              paddingHorizontal: 12,
              paddingVertical: 6,
            }}
          >
            <RNText style={{ fontSize: 12, fontWeight: '600', color: scheme[ink] }}>{fill}</RNText>
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
        {(['background', 'surface', 'surfaceElevated', 'surfaceSecondary'] as const).map((key) => (
          <View
            key={key}
            style={{
              backgroundColor: scheme[key],
              borderRadius: 6,
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderWidth: 1,
              borderColor: scheme.border,
            }}
          >
            <RNText style={{ fontSize: 11, color: scheme.textSecondary }}>{key}</RNText>
          </View>
        ))}
      </View>
      <View style={{ marginTop: 12 }}>
        <RNText style={{ fontSize: 14, color: scheme.textPrimary }}>Primary text</RNText>
        <RNText style={{ fontSize: 13, color: scheme.textSecondary }}>Secondary text</RNText>
        <RNText style={{ fontSize: 12, color: scheme.textTertiary }}>Tertiary text</RNText>
      </View>
    </View>
  );
};

export function ColorsAllPresets() {
  const theme = useTheme();

  return (
    <View>
      <RNText style={{ fontSize: 14, color: theme.colors.textSecondary, marginBottom: 24 }}>
        The default theme has {THEME_PRESETS.length} color presets. Each preset defines both light
        and dark variants with unique accent, surface, and text colors.
      </RNText>
      {THEME_PRESETS.map((p) => (
        <View key={p.id} style={{ marginBottom: 24 }}>
          <View style={{ flexDirection: 'row', gap: 16, flexWrap: 'wrap' }}>
            <View style={PANE}>
              <PresetCard preset={p.id} isDark={false} />
            </View>
            <View style={PANE}>
              <PresetCard preset={p.id} isDark />
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}

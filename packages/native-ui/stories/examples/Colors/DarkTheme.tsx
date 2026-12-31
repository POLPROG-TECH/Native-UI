import { Text as RNText, View } from 'react-native';
import { NativeUIProvider, useTheme } from '@polprog/native-ui';

const ColorSwatch = ({ name, value }: { name: string; value: string }) => {
  const theme = useTheme();

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
      <View
        style={{
          width: 48,
          height: 48,
          borderRadius: 10,
          backgroundColor: value,
          borderWidth: 1,
          borderColor: 'rgba(0,0,0,0.1)',
          marginRight: 12,
        }}
      />
      <View style={{ flex: 1 }}>
        <RNText style={{ fontSize: 14, fontWeight: '600', color: theme.colors.textPrimary }}>
          {name}
        </RNText>
        <RNText
          style={{ fontSize: 12, color: theme.colors.textSecondary, fontFamily: 'monospace' }}
        >
          {value}
        </RNText>
      </View>
    </View>
  );
};

const ColorSection = ({ title, colors }: { title: string; colors: [string, string][] }) => {
  const theme = useTheme();

  return (
    <View style={{ marginBottom: 32 }}>
      <RNText
        style={{
          fontSize: 18,
          fontWeight: '700',
          marginBottom: 16,
          color: theme.colors.textPrimary,
        }}
      >
        {title}
      </RNText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
        {colors.map(([name, value]) => (
          <View key={name} style={{ width: 200 }}>
            <ColorSwatch name={name} value={value} />
          </View>
        ))}
      </View>
    </View>
  );
};

function DarkPalette() {
  const { colors } = useTheme();
  /* `chart` is a list of colors and has a story of its own. */
  const { chart: _chart, ...scheme } = colors;
  const entries = Object.entries(scheme);

  const surfaces = entries.filter(
    ([name]) => name.startsWith('background') || name.startsWith('surface'),
  );
  const text = entries.filter(([name]) => name.startsWith('text'));
  const accent = entries.filter(([name]) => name.startsWith('primary'));
  const semantic = entries.filter(([name]) =>
    ['success', 'successLight', 'warning', 'warningLight', 'error', 'errorLight', 'info'].includes(
      name,
    ),
  );

  return (
    <View style={{ backgroundColor: scheme.background, padding: 16, borderRadius: 14 }}>
      <ColorSection title="Surfaces" colors={surfaces} />
      <ColorSection title="Text" colors={text} />
      <ColorSection title="Accent" colors={accent} />
      <ColorSection title="Semantic" colors={semantic} />
    </View>
  );
}

export function ColorsDarkTheme() {
  return (
    <NativeUIProvider config={{ theme: 'default', colorMode: 'dark' }}>
      <DarkPalette />
    </NativeUIProvider>
  );
}

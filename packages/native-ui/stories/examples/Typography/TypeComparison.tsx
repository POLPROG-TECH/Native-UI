import { ScrollView, Text as RNText, View } from 'react-native';
import { typography, useTheme, type TypographyStyle } from '@polprog/native-ui';

const NARROW_COLUMNS = ['Size', 'Line', 'Weight'] as const;

const NAME_COLUMN = { width: 140 } as const;
const NARROW_COLUMN = { width: 60 } as const;

const TABLE_MIN_WIDTH = 480;

function ComparisonHeader() {
  const { colors } = useTheme();
  const headerText = { fontSize: 12, fontWeight: '600', color: colors.textSecondary } as const;

  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: colors.surfaceSecondary,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
      }}
    >
      <RNText style={{ ...NAME_COLUMN, ...headerText }}>Variant</RNText>
      {NARROW_COLUMNS.map((column) => (
        <RNText key={column} style={{ ...NARROW_COLUMN, ...headerText }}>
          {column}
        </RNText>
      ))}
      <RNText style={{ flex: 1, ...headerText }}>Preview</RNText>
    </View>
  );
}

interface ComparisonRowProps {
  variant: string;
  style: TypographyStyle;
  index: number;
}

function ComparisonRow({ variant, style, index }: ComparisonRowProps) {
  const { colors } = useTheme();
  const cell = { ...NARROW_COLUMN, fontSize: 12, color: colors.textSecondary };

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        backgroundColor: index % 2 === 0 ? colors.surface : colors.surfaceSecondary,
        borderBottomWidth: 1,
        borderBottomColor: colors.divider,
      }}
    >
      <RNText
        style={{
          ...NAME_COLUMN,
          fontSize: 13,
          fontWeight: '500',
          color: colors.textPrimary,
          fontFamily: 'monospace',
        }}
      >
        {variant}
      </RNText>
      <RNText style={cell}>{style.fontSize}px</RNText>
      <RNText style={cell}>{style.lineHeight}px</RNText>
      <RNText style={cell}>{style.fontWeight}</RNText>
      <RNText style={{ flex: 1, ...style, color: colors.textPrimary }} numberOfLines={1}>
        Abc 123
      </RNText>
    </View>
  );
}

export function TypographyTypeComparison() {
  const { colors } = useTheme();

  return (
    <View>
      <RNText style={{ fontSize: 14, color: colors.textSecondary, marginBottom: 16 }}>
        Compare all typography variants at a glance. Each row shows the variant name, specs, and a
        text sample.
      </RNText>
      <View
        style={{
          borderWidth: 1,
          borderColor: colors.border,
          borderRadius: 10,
          overflow: 'hidden',
        }}
      >
        <ScrollView horizontal contentContainerStyle={{ flexGrow: 1 }}>
          <View style={{ flexGrow: 1, minWidth: TABLE_MIN_WIDTH }}>
            <ComparisonHeader />
            {Object.entries(typography).map(([variant, style], index) => (
              <ComparisonRow key={variant} variant={variant} style={style} index={index} />
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

import { Text as RNText, View } from 'react-native';
import {
  typography,
  useTheme,
  type TypographyStyle,
  type TypographyVariant,
} from '@polprog/native-ui';

interface VariantGroup {
  title: string;
  variants: TypographyVariant[];
}

interface TypographySampleProps {
  variant: string;
  style: TypographyStyle;
}

function sampleText(variant: string): string {
  return variant.startsWith('mono') || variant.startsWith('amount')
    ? '€1,234,567.89'
    : 'The quick brown fox jumps over the lazy dog';
}

function formatFontVariant(fontVariant: TypographyStyle['fontVariant']): string {
  if (!fontVariant) {
    return '';
  }

  return ` · ${Array.isArray(fontVariant) ? fontVariant.join(', ') : fontVariant}`;
}

function SampleSpecs({ variant, style }: TypographySampleProps) {
  const { colors } = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 8,
      }}
    >
      <RNText
        style={{
          fontSize: 12,
          fontWeight: '600',
          color: colors.primaryText,
          fontFamily: 'monospace',
        }}
      >
        {variant}
      </RNText>
      <RNText
        style={{
          flexShrink: 1,
          fontSize: 11,
          color: colors.textTertiary,
          fontFamily: 'monospace',
        }}
      >
        {style.fontSize}px / {style.lineHeight}px · {style.fontWeight}
        {style.letterSpacing ? ` · ls: ${style.letterSpacing}` : ''}
        {formatFontVariant(style.fontVariant)}
      </RNText>
    </View>
  );
}

function TypographySample({ variant, style }: TypographySampleProps) {
  const { colors } = useTheme();

  return (
    <View
      style={{
        marginBottom: 20,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: colors.divider,
      }}
    >
      <SampleSpecs variant={variant} style={style} />
      <RNText style={{ ...style, color: colors.textPrimary }}>{sampleText(variant)}</RNText>
    </View>
  );
}

const VARIANT_GROUPS: VariantGroup[] = [
  { title: 'Display', variants: ['displayLarge', 'displayMedium'] },
  { title: 'Headings', variants: ['h1', 'h2', 'h3'] },
  { title: 'Body', variants: ['bodyLarge', 'body', 'bodySmall'] },
  { title: 'Labels & Caption', variants: ['label', 'labelSmall', 'caption'] },
  { title: 'Monospace / Tabular', variants: ['mono', 'monoLarge', 'monoSmall'] },
];

function GroupTitle({ title, isFirst }: { title: string; isFirst: boolean }) {
  const { colors } = useTheme();

  return (
    <RNText
      style={{
        fontSize: 20,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: 20,
        ...(isFirst ? {} : { marginTop: 12 }),
      }}
    >
      {title}
    </RNText>
  );
}

export function TypographyFullScale() {
  return (
    <View>
      {VARIANT_GROUPS.map((group, index) => (
        <View key={group.title}>
          <GroupTitle title={group.title} isFirst={index === 0} />
          {group.variants.map((v) => (
            <TypographySample key={v} variant={v} style={typography[v]} />
          ))}
        </View>
      ))}
    </View>
  );
}

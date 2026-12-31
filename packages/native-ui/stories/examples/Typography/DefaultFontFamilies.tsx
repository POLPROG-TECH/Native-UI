import { Text as RNText, View } from 'react-native';
import {
  spaceGroteskFontFamilies,
  systemFontFamilies,
  useTheme,
  type FontFamilies,
} from '@polprog/native-ui';

const SHOWN_WEIGHTS = ['regular', 'medium', 'semiBold', 'bold'] as const;

function FamilyCard({ caption, families }: { caption: string; families: FontFamilies }) {
  const { colors } = useTheme();

  return (
    <View style={{ padding: 12, borderWidth: 1, borderColor: colors.border, borderRadius: 10 }}>
      <RNText
        style={{
          fontSize: 12,
          color: colors.textSecondary,
          marginBottom: 6,
          fontFamily: 'monospace',
        }}
      >
        {caption}
      </RNText>
      {SHOWN_WEIGHTS.map((w) => (
        <RNText key={w} style={{ fontSize: 13, color: colors.textPrimary }}>
          <RNText style={{ fontFamily: 'monospace', color: colors.primaryText }}>{w}</RNText>
          {` → ${families[w]}`}
        </RNText>
      ))}
    </View>
  );
}

export function TypographyDefaultFontFamilies() {
  return (
    <View style={{ gap: 12 }}>
      <FamilyCard
        caption="spaceGroteskFontFamilies (provider default)"
        families={spaceGroteskFontFamilies}
      />
      <FamilyCard caption="systemFontFamilies (opt-out)" families={systemFontFamilies} />
    </View>
  );
}

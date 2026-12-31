import type { ReactNode } from 'react';
import { Text as RNText, View } from 'react-native';
import {
  defaultSemanticColors,
  defaultSemanticSpacing,
  defaultSemanticTypography,
  resolveColorScheme,
  spacing,
  typography,
  useTheme,
  type Spacing,
  type ThemeColors,
  type TypographyVariant,
} from '@polprog/native-ui';

const scheme = resolveColorScheme({
  isDark: false,
  preset: 'default',
  fontColor: 'default',
  highContrast: false,
  customAccent: null,
});

interface TokenRowProps {
  semantic: string;
  primitive: string;
  value?: string;
  children?: ReactNode;
}

const TokenRow = ({ semantic, primitive, value, children }: TokenRowProps) => {
  const theme = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
      }}
    >
      {children}
      <RNText
        style={{
          width: 160,
          flexShrink: 1,
          fontSize: 13,
          fontWeight: '600',
          color: theme.colors.textPrimary,
        }}
      >
        {semantic}
      </RNText>
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          columnGap: 8,
          flexShrink: 1,
        }}
      >
        <RNText
          style={{ fontSize: 13, color: theme.colors.textSecondary, fontFamily: 'monospace' }}
        >
          → {primitive}
        </RNText>
        {value !== undefined && (
          <RNText
            style={{ fontSize: 11, color: theme.colors.textTertiary, fontFamily: 'monospace' }}
          >
            {value}
          </RNText>
        )}
      </View>
    </View>
  );
};

const ColorRow = ({ semantic, primitive }: { semantic: string; primitive: ThemeColors }) => {
  const value = scheme[primitive];
  const hex = typeof value === 'string' && value.startsWith('#') ? value : undefined;

  return (
    <TokenRow semantic={semantic} primitive={primitive} value={hex}>
      {hex !== undefined && (
        <View
          style={{
            width: 28,
            height: 28,
            borderRadius: 6,
            backgroundColor: hex,
            borderWidth: 1,
            borderColor: 'rgba(0,0,0,0.1)',
            marginRight: 12,
          }}
        />
      )}
    </TokenRow>
  );
};

const SpacingRow = ({ semantic, primitive }: { semantic: string; primitive: Spacing }) => {
  const theme = useTheme();
  const px = spacing[primitive];

  return (
    <TokenRow semantic={semantic} primitive={primitive} value={`${px}px`}>
      <View
        style={{
          width: px,
          height: 12,
          borderRadius: 3,
          backgroundColor: theme.colors.primary,
          marginRight: 12,
          minWidth: 4,
        }}
      />
    </TokenRow>
  );
};

const TypographyRow = ({
  semantic,
  primitive,
}: {
  semantic: string;
  primitive: TypographyVariant;
}) => {
  const { fontSize, fontWeight } = typography[primitive];

  return (
    <TokenRow semantic={semantic} primitive={primitive} value={`${fontSize}px / ${fontWeight}`} />
  );
};

const Section = ({ title, children }: { title: string; children: ReactNode }) => {
  const theme = useTheme();

  return (
    <View style={{ marginBottom: 40 }}>
      <RNText
        style={{
          fontSize: 20,
          fontWeight: '700',
          color: theme.colors.textPrimary,
          marginBottom: 16,
        }}
      >
        {title}
      </RNText>
      {children}
    </View>
  );
};

/** Copies, because TypeScript lists the values of an interface as `any`. */
const COLOR_TOKENS = Object.entries({ ...defaultSemanticColors });
const SPACING_TOKENS = Object.entries({ ...defaultSemanticSpacing });
const TYPOGRAPHY_TOKENS = Object.entries({ ...defaultSemanticTypography });

export function SemanticTokensDefault() {
  const theme = useTheme();

  return (
    <View style={{ backgroundColor: theme.colors.surfaceSecondary, padding: 24 }}>
      <RNText
        style={{
          fontSize: 28,
          fontWeight: '700',
          color: theme.colors.textPrimary,
          marginBottom: 8,
        }}
      >
        Semantic Tokens
      </RNText>
      <RNText
        style={{ fontSize: 15, color: theme.colors.textSecondary, marginBottom: 32, maxWidth: 600 }}
      >
        Intent-based aliases that map to primitive tokens. Override these per-app for branding
        without touching the underlying design primitives.
      </RNText>

      <Section title="Colors">
        {COLOR_TOKENS.map(([semantic, primitive]) => (
          <ColorRow key={semantic} semantic={semantic} primitive={primitive} />
        ))}
      </Section>

      <Section title="Spacing">
        {SPACING_TOKENS.map(([semantic, primitive]) => (
          <SpacingRow key={semantic} semantic={semantic} primitive={primitive} />
        ))}
      </Section>

      <Section title="Typography">
        {TYPOGRAPHY_TOKENS.map(([semantic, primitive]) => (
          <TypographyRow key={semantic} semantic={semantic} primitive={primitive} />
        ))}
      </Section>
    </View>
  );
}

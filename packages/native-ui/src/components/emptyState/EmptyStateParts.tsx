import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { renderIconSlot, type IconSlot } from '../../primitives/iconSlot';
import { useTheme } from '../../theme';
import type { EmptyStateSizeTokens } from '../../tokens/components';
import type { TypographyVariant } from '../../tokens/typography';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import { HEADING_LEVEL, headingProps } from '../../utils/headingProps';

interface EmptyStateIconProps {
  icon: IconSlot | undefined;
  preset: EmptyStateSizeTokens;
}

export function EmptyStateIcon({ icon, preset }: EmptyStateIconProps) {
  const theme = useTheme();

  if (icon == null || icon === false || icon === '') {
    return null;
  }

  return (
    <View style={{ marginBottom: preset.iconMarginBottom }} {...hiddenFromAccessibility}>
      {renderIconSlot(icon, { color: theme.colors.textSecondary, size: preset.iconSize })}
    </View>
  );
}

interface EmptyStateTextProps {
  text: string;
  variant: TypographyVariant | undefined;
  preset: EmptyStateSizeTokens;
}

export function EmptyStateTitle({ text, variant, preset }: EmptyStateTextProps) {
  const theme = useTheme();

  return (
    <Text
      style={[
        theme.typography[variant ?? preset.titleVariant],
        styles.centered,
        { color: theme.colors.textPrimary },
      ]}
      {...headingProps(HEADING_LEVEL.section)}
    >
      {text}
    </Text>
  );
}

export function EmptyStateMessage({ text, variant, preset }: EmptyStateTextProps) {
  const theme = useTheme();

  return (
    <Text
      style={[
        theme.typography[variant ?? preset.messageVariant],
        styles.centered,
        { color: theme.colors.textSecondary, marginTop: preset.messageMarginTop },
      ]}
    >
      {text}
    </Text>
  );
}

interface EmptyStateActionProps {
  preset: EmptyStateSizeTokens;
  children: ReactNode;
}

export function EmptyStateAction({ preset, children }: EmptyStateActionProps) {
  return <View style={[styles.action, { marginTop: preset.actionMarginTop }]}>{children}</View>;
}

const styles = StyleSheet.create({
  centered: {
    maxWidth: '100%',
    textAlign: 'center',
  },
  action: {
    maxWidth: '100%',
  },
});

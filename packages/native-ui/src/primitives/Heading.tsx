import type React from 'react';
import { Text, type TextProps, type TextStyle } from 'react-native';
import { useTheme } from '../theme';
import { textColorOf, type TextColorToken } from '../tokens/textTokens';
import type { TypographyVariant } from '../tokens/typography';
import { HEADING_LEVEL, headingProps, type HeadingLevel } from '../utils/headingProps';

interface HeadingLook {
  variant: TypographyVariant;
  headingLevel: HeadingLevel;
}

const LEVEL_LOOK = {
  display: { variant: 'displayLarge', headingLevel: HEADING_LEVEL.screen },
  displayMedium: { variant: 'displayMedium', headingLevel: HEADING_LEVEL.screen },
  1: { variant: 'h1', headingLevel: HEADING_LEVEL.screen },
  2: { variant: 'h2', headingLevel: HEADING_LEVEL.section },
  3: { variant: 'h3', headingLevel: HEADING_LEVEL.subsection },
} as const satisfies Record<string | number, HeadingLook>;

export interface HeadingProps extends TextProps {
  /** Heading level: 1 → h1, 2 → h2, 3 → h3, 'display' → displayLarge, 'displayMedium' → displayMedium */
  level?: keyof typeof LEVEL_LOOK;
  /**
   * Color token. Accent and feedback keys resolve to their readable `*Text`
   * variants. (default: 'textPrimary')
   */
  color?: TextColorToken;
  /** Text alignment */
  align?: TextStyle['textAlign'];
  children: React.ReactNode;
}

/**
 * Heading component with accessible header role.
 *
 * @example
 * ```tsx
 * <Heading level={1}>Page Title</Heading>
 * <Heading level={3} color="textSecondary">Section</Heading>
 * ```
 */
export function Heading({
  level = HEADING_LEVEL.screen,
  color = 'textPrimary',
  align,
  style,
  children,
  ...rest
}: HeadingProps) {
  const theme = useTheme();
  const { variant, headingLevel } = LEVEL_LOOK[level];

  return (
    <Text
      {...headingProps(headingLevel)}
      style={[
        theme.typography[variant],
        {
          color: textColorOf(theme.colors, color),
          textAlign: align,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}

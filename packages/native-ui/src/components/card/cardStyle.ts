import type { StyleProp, ViewStyle } from 'react-native';
import type { Theme } from '../../theme/types';
import { CARD_ELEVATION, CARD_SIZE, type CardProps } from './types';

export type CardStyleOptions = Pick<CardProps, 'size' | 'elevation' | 'padded' | 'style'>;

export function buildCardStyle(theme: Theme, options: CardStyleOptions): StyleProp<ViewStyle> {
  const { size = CARD_SIZE.regular, elevation = CARD_ELEVATION.md, padded = true } = options;
  const tokens = theme.components.card;
  const sizeTokens = tokens[size];

  return [
    {
      backgroundColor: theme.colors.surface,
      borderRadius: sizeTokens.radius,
      borderColor: theme.colors.borderLight,
      borderWidth: tokens.borderWidth,
    },
    theme.elevation[elevation],
    padded ? { padding: sizeTokens.padding } : undefined,
    options.style,
  ];
}

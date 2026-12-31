import type { StyleProp, TextStyle } from 'react-native';
import {
  nativeTextTransform,
  TEXT_TRANSFORM,
  type NativeTextTransform,
} from '../../primitives/textTransform';
import type { Theme } from '../../theme/types';
import type { TypographyVariant } from '../../tokens/typography';
import type { ListHeaderSize, ListHeaderTransform } from './types';

interface SizeConfig {
  typographyKey: TypographyVariant;
  useMutedColor: boolean;
  defaultTransform: ListHeaderTransform;
}

const SIZE_CONFIG: Record<ListHeaderSize, SizeConfig> = {
  lg: { typographyKey: 'h1', useMutedColor: false, defaultTransform: TEXT_TRANSFORM.none },
  md: { typographyKey: 'h3', useMutedColor: false, defaultTransform: TEXT_TRANSFORM.none },
  sm: { typographyKey: 'title', useMutedColor: false, defaultTransform: TEXT_TRANSFORM.none },
  xs: {
    typographyKey: 'overline',
    useMutedColor: true,
    defaultTransform: TEXT_TRANSFORM.uppercase,
  },
};

export interface ResolvedHeaderTitle {
  displayTitle: string;
  textTransform?: NativeTextTransform;
}

function applyHeaderTransform(title: string, transform: ListHeaderTransform): ResolvedHeaderTitle {
  if (typeof transform === 'function') {
    return { displayTitle: transform(title) };
  }

  return { displayTitle: title, textTransform: nativeTextTransform(transform) };
}

export function resolveHeaderTitle(
  title: string,
  size: ListHeaderSize,
  transform: ListHeaderTransform | undefined,
): ResolvedHeaderTitle {
  return applyHeaderTransform(title, transform ?? SIZE_CONFIG[size].defaultTransform);
}

export function buildHeaderTitleStyle(
  theme: Theme,
  size: ListHeaderSize,
  textTransform: NativeTextTransform | undefined,
): StyleProp<TextStyle> {
  const config = SIZE_CONFIG[size];
  const { letterSpacing } = theme.components.listHeader[size];

  return [
    theme.typography[config.typographyKey],
    { color: config.useMutedColor ? theme.colors.textTertiary : theme.colors.textPrimary },
    textTransform ? { textTransform } : null,
    letterSpacing !== undefined ? { letterSpacing } : null,
  ];
}

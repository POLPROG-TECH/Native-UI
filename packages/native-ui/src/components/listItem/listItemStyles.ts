import { useMemo } from 'react';
import { StyleSheet, type TextStyle, type ViewStyle } from 'react-native';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import type { ListItemTokens } from '../../tokens/components';
import { useListSectionContext } from '../listSection/listSectionContext';

function buildListItemStyles(tokens: ListItemTokens) {
  return {
    ...StyleSheet.create({
      row: { minHeight: tokens.minHeight, gap: tokens.gap },
      iconContainer: { width: tokens.iconBoxSize, height: tokens.iconBoxSize },
      subtitle: { marginTop: tokens.subtitleMarginTop },
      valueBeforeChevron: { marginEnd: tokens.valueChevronGap },
      right: { gap: tokens.trailingGap },
    }),
    hitSlop: { top: tokens.pressHitSlop, bottom: tokens.pressHitSlop, left: 0, right: 0 },
  };
}

export type ListItemStyles = ReturnType<typeof buildListItemStyles>;

export function useListItemStyles(): ListItemStyles {
  const tokens = useTheme().components.listItem;

  return useMemo(() => buildListItemStyles(tokens), [tokens]);
}

/** A row outside a group is a card of its own. */
function cardStyle({ colors, components }: Theme, omitSpacing: boolean): ViewStyle {
  const tokens = components.listItem;

  return {
    backgroundColor: colors.surface,
    borderRadius: tokens.radius,
    paddingVertical: tokens.paddingVertical,
    paddingHorizontal: tokens.paddingHorizontal,
    marginBottom: omitSpacing ? 0 : tokens.marginBottom,
  };
}

export function useRowSurfaceStyle(omitSpacing: boolean): ViewStyle {
  const theme = useTheme();
  const { grouped } = useListSectionContext();
  const { groupedPaddingVertical } = theme.components.listItem;

  return useMemo(
    () => (grouped ? { paddingVertical: groupedPaddingVertical } : cardStyle(theme, omitSpacing)),
    [grouped, groupedPaddingVertical, theme, omitSpacing],
  );
}

export function useSecondaryTextStyle(): TextStyle {
  const textTertiary = useTheme().colors.textTertiary;

  return useMemo(() => ({ color: textTertiary }), [textTertiary]);
}

export const listItemLayout = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelContainer: {
    flex: 1,
  },
  labelBesideValue: {
    minWidth: '15%',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  value: {
    flexShrink: 1,
  },
});

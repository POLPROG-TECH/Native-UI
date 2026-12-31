import { useCallback, useMemo } from 'react';
import { StyleSheet, type ViewStyle } from 'react-native';
import { useTheme } from '../../theme';
import type { BottomTabBarTokens } from '../../tokens/components';
import { TAB_INDICATOR } from '../../tokens/components/layout';
import { FONT_WEIGHT } from '../../tokens/fonts';

function indicatorOverhang(tokens: BottomTabBarTokens): number {
  if (tokens.indicator !== TAB_INDICATOR.pill) {
    return 0;
  }

  return Math.max(0, (tokens.indicatorHeight - tokens.iconWrapSize) / 2);
}

function buildTabStyles(tokens: BottomTabBarTokens) {
  return StyleSheet.create({
    item: {
      paddingVertical: tokens.itemPaddingVertical,
      minHeight: tokens.itemMinHeight,
    },
    iconWrap: {
      width: tokens.iconWrapSize,
      height: tokens.iconWrapSize,
      marginVertical: indicatorOverhang(tokens),
    },
    badge: {
      top: tokens.badgeOffsetTop,
      end: tokens.badgeOffsetEnd,
      minWidth: tokens.badgeSize,
      height: tokens.badgeSize,
      borderRadius: tokens.badgeSize / 2,
      paddingHorizontal: tokens.badgePaddingHorizontal,
    },
    badgeText: {
      fontSize: tokens.badgeFontSize,
      lineHeight: tokens.badgeLineHeight,
    },
    label: {
      fontSize: tokens.labelFontSize,
      marginTop: tokens.labelMarginTop,
      letterSpacing: tokens.labelLetterSpacing,
    },
  });
}

export type TabStyles = ReturnType<typeof buildTabStyles>;

export function useTabStyles(): TabStyles {
  const tokens = useTheme().components.bottomTabBar;

  return useMemo(() => buildTabStyles(tokens), [tokens]);
}

export function usePressableTabStyle(tabStyles: TabStyles, focusRingStyle: ViewStyle | undefined) {
  const pressedOpacity = useTheme().opacity.inactive;

  return useCallback(
    ({ pressed }: { pressed: boolean }) => [
      tabLayout.item,
      tabStyles.item,
      pressed && { opacity: pressedOpacity },
      focusRingStyle,
    ],
    [tabStyles, pressedOpacity, focusRingStyle],
  );
}

export function useTabLabelStyle(tabStyles: TabStyles, focused: boolean) {
  const theme = useTheme();
  const mediumFont = theme.fontFamilies.medium;
  const tint = focused ? theme.colors.primaryText : theme.colors.textTertiary;

  return useMemo(
    () => [tabLayout.label, tabStyles.label, { color: tint, fontFamily: mediumFont }],
    [tabStyles, tint, mediumFont],
  );
}

export const tabLayout = StyleSheet.create({
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontWeight: FONT_WEIGHT.bold,
  },
  label: {
    fontWeight: FONT_WEIGHT.medium,
  },
});

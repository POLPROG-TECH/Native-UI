import React, { useCallback } from 'react';
import { Pressable, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { Text } from '../../primitives';
import { useFocusRing } from '../../hooks/useFocusRing';
import { usePopOnChange } from '../../hooks/usePopOnChange';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { TAB_INDICATOR } from '../../tokens/components/layout';
import { MOTION_KIND } from '../../tokens/motion';
import type { BottomTabBarItem } from './types';
import { TabIndicator } from './TabIndicator';
import { formatBadge, shouldRenderBadge } from './tabBadge';
import {
  tabLayout,
  usePressableTabStyle,
  useTabLabelStyle,
  useTabStyles,
  type TabStyles,
} from './tabItemStyles';
import { accessibilityStateProps } from '../../utils/accessibilityStateProps';

function useBadgeText(badge: BottomTabBarItem['badge']): string | null {
  const { components, labels } = useTheme();

  return shouldRenderBadge(badge)
    ? formatBadge(badge, components.bottomTabBar.maxNumericBadge, labels.countOverflow)
    : null;
}

interface TabBadgeProps {
  text: string | null;
  tabStyles: TabStyles;
}

function TabBadge({ text, tabStyles }: TabBadgeProps) {
  const theme = useTheme();
  const popStyle = usePopOnChange(text ?? '');

  if (text === null) {
    return null;
  }

  return (
    <Animated.View
      style={[
        tabLayout.badge,
        tabStyles.badge,
        { backgroundColor: theme.colors.primary },
        popStyle,
      ]}
    >
      <Text style={[tabLayout.badgeText, tabStyles.badgeText, { color: theme.colors.onPrimary }]}>
        {text}
      </Text>
    </Animated.View>
  );
}

/** The icon of the chosen tab grows with a small bounce. */
function useIconPop(focused: boolean) {
  const { restIconScale, indicatorDurationMs } = useTheme().components.bottomTabBar;
  const progress = useTransition(focused ? 1 : 0, {
    durationMs: indicatorDurationMs,
    spring: MOTION_KIND.pop,
  });

  return useAnimatedStyle(
    () => ({ transform: [{ scale: restIconScale + (1 - restIconScale) * progress.get() }] }),
    [progress, restIconScale],
  );
}

interface TabIconProps {
  readonly item: BottomTabBarItem;
  readonly focused: boolean;
  readonly badgeText: string | null;
  readonly tabStyles: TabStyles;
  readonly testID?: string;
}

function TabIcon({ item, focused, badgeText, tabStyles, testID }: TabIconProps) {
  const theme = useTheme();
  const tokens = theme.components.bottomTabBar;
  const color = focused ? theme.colors.primaryText : theme.colors.textSecondary;
  const iconStyle = useIconPop(focused);

  return (
    <View style={[tabLayout.iconWrap, tabStyles.iconWrap]}>
      {tokens.indicator === TAB_INDICATOR.pill && (
        <TabIndicator active={focused} testID={testID ? `${testID}-indicator` : undefined} />
      )}
      <Animated.View style={iconStyle}>
        {item.icon({ color, size: tokens.iconSize, focused })}
      </Animated.View>
      <TabBadge text={badgeText} tabStyles={tabStyles} />
    </View>
  );
}

interface TabItemProps {
  readonly item: BottomTabBarItem;
  readonly focused: boolean;
  readonly onSelect: (key: string) => void;
  readonly testID?: string;
}

export const TabItem = React.memo(function TabItem(props: TabItemProps) {
  const { item, focused, onSelect, testID } = props;
  const theme = useTheme();
  const tabStyles = useTabStyles();
  const { focusProps, focusRingStyle } = useFocusRing();
  const handlePress = useCallback(() => onSelect(item.key), [item.key, onSelect]);
  const pressableStyle = usePressableTabStyle(tabStyles, focusRingStyle);
  const labelStyle = useTabLabelStyle(tabStyles, focused);
  const badgeText = useBadgeText(item.badge);
  const defaultName = badgeText === null ? item.label : `${item.label}, ${badgeText}`;

  return (
    <Pressable
      testID={testID}
      onPress={handlePress}
      {...focusProps}
      accessibilityLabel={item.accessibilityLabel ?? defaultName}
      {...accessibilityStateProps('tab', { selected: focused })}
      style={pressableStyle}
      hitSlop={theme.components.bottomTabBar.hitSlop}
    >
      <TabIcon {...{ item, focused, badgeText, tabStyles, testID }} />
      <Text numberOfLines={1} style={labelStyle}>
        {item.label}
      </Text>
    </Pressable>
  );
});

import type React from 'react';
import { StyleSheet, View, type LayoutChangeEvent, type ViewStyle } from 'react-native';
import { FOCUS_RING_PLACEMENT, usePlacedFocusRing } from '../../hooks/usePlacedFocusRing';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { accessibilityStateProps } from '../../utils/accessibilityStateProps';
import { ChoiceLabel } from '../selection/ChoiceLabel';
import { FadePressable } from '../press/FadePressable';

export interface TabItem<T extends string> {
  value: T;
  label: string;
  /** Rendered before the label (an icon or a Badge). */
  leading?: React.ReactNode;
  /** @default false */
  disabled?: boolean;
  /** Accessible name when it should differ from `label`. */
  accessibilityLabel?: string;
  testID?: string;
}

export interface TabButtonProps<T extends string> {
  tab: TabItem<T>;
  selected: boolean;
  disabled: boolean;
  stretch: boolean;
  /** Whether the shared line already lies under the tab. */
  hasIndicator: boolean;
  onSelect: (value: T) => void;
  onLayout: (event: LayoutChangeEvent) => void;
}

function buttonStyle(theme: Theme, stretch: boolean, disabled: boolean) {
  const tokens = theme.components.tabs;

  return [
    styles.button,
    stretch && styles.stretch,
    {
      gap: tokens.gap,
      minHeight: tokens.minHeight,
      paddingHorizontal: tokens.paddingHorizontal,
    },
    disabled && { opacity: theme.opacity.disabled },
  ];
}

export function tabIndicatorStyle(theme: Theme): ViewStyle {
  const tokens = theme.components.tabs;

  return {
    bottom: 0,
    height: tokens.indicatorHeight,
    borderRadius: tokens.indicatorRadius,
    backgroundColor: tokens.activeColor ?? theme.colors.primaryControl,
  };
}

export function TabButton<T extends string>(props: TabButtonProps<T>) {
  const { tab, selected, disabled, stretch } = props;
  const theme = useTheme();
  const { labelVariant, activeColor } = theme.components.tabs;
  const hasOwnIndicator = selected && !props.hasIndicator;
  const ringPlace = stretch ? FOCUS_RING_PLACEMENT.outside : FOCUS_RING_PLACEMENT.inset;
  const { focusProps, focusRingStyle } = usePlacedFocusRing(ringPlace);

  return (
    <FadePressable
      testID={tab.testID}
      onPress={() => props.onSelect(tab.value)}
      onLayout={props.onLayout}
      {...focusProps}
      disabled={disabled}
      accessibilityLabel={tab.accessibilityLabel ?? tab.label}
      {...accessibilityStateProps('tab', { selected, disabled })}
      style={[buttonStyle(theme, stretch, disabled), focusRingStyle]}
    >
      {tab.leading}
      <ChoiceLabel
        isChosen={selected}
        chosenColor={activeColor ?? theme.colors.primaryText}
        style={theme.typography[labelVariant]}
      >
        {tab.label}
      </ChoiceLabel>
      {hasOwnIndicator && <View style={[styles.indicator, tabIndicatorStyle(theme)]} />}
    </FadePressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stretch: {
    flex: 1,
  },
  indicator: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
});

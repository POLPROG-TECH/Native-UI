import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { FOCUS_RING_PLACEMENT, usePlacedFocusRing } from '../../hooks/usePlacedFocusRing';
import { renderIconSlot, type IconSlot } from '../../primitives/iconSlot';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { accessibilityStateProps } from '../../utils/accessibilityStateProps';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import { FadePressable } from '../press/FadePressable';
import { useItemArrival } from './useItemArrival';

export interface ActionSheetAction {
  label: string;
  onPress: () => void;
  icon?: IconSlot;
  /** Draws the action in the error color (delete, sign out). @default false */
  destructive?: boolean;
  /** @default false */
  disabled?: boolean;
  testID?: string;
}

export interface ActionSheetItemProps {
  action: ActionSheetAction;
  onSelect: (action: ActionSheetAction) => void;
  /** Position in the menu, counted from 0. */
  index: number;
}

function itemStyle(theme: Theme, divided: boolean, disabled: boolean) {
  const tokens = theme.components.actionSheet;

  return [
    styles.item,
    {
      minHeight: tokens.itemMinHeight,
      paddingHorizontal: tokens.itemPaddingHorizontal,
    },
    divided && { borderTopWidth: tokens.dividerWidth, borderTopColor: theme.colors.divider },
    disabled && { opacity: theme.opacity.disabled },
  ];
}

export function ActionSheetItem({ action, onSelect, index }: ActionSheetItemProps) {
  const theme = useTheme();
  const tokens = theme.components.actionSheet;
  const { focusProps, focusRingStyle } = usePlacedFocusRing(FOCUS_RING_PLACEMENT.inset);
  const arrivalStyle = useItemArrival(index);
  const disabled = action.disabled === true;
  const color = action.destructive ? theme.colors.errorText : theme.colors.textPrimary;

  return (
    <FadePressable
      testID={action.testID}
      onPress={() => onSelect(action)}
      {...focusProps}
      disabled={disabled}
      accessibilityLabel={action.label}
      {...accessibilityStateProps('menuitem', { disabled })}
      style={[itemStyle(theme, index > 0, disabled), focusRingStyle]}
    >
      <Animated.View style={[styles.content, { gap: tokens.itemGap }, arrivalStyle]}>
        {action.icon ? (
          <View {...hiddenFromAccessibility}>
            {renderIconSlot(action.icon, { color, size: tokens.iconSize })}
          </View>
        ) : null}
        <Text style={[theme.typography[tokens.labelVariant], styles.label, { color }]}>
          {action.label}
        </Text>
      </Animated.View>
    </FadePressable>
  );
}

const styles = StyleSheet.create({
  item: {
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    flex: 1,
  },
});

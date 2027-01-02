import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useStaggeredArrival } from '../../hooks/useStaggeredArrival';
import { useTransition } from '../../hooks/useTransition';
import { renderIconSlot } from '../../primitives/iconSlot';
import { SystemIcon } from '../../primitives/SystemIcon';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import { usePopoverSpot } from '../popover/PopoverContext';
import { popoverInnerRadius } from '../popover/popoverStyles';
import { POPOVER_PLACEMENT } from '../popover/types';
import { menuItemAccessibility } from './menuItemAccessibility';
import { MENU_ITEM_TONE, type MenuItem } from './types';
import type { MenuCursor } from './useMenuCursor';
import { useMenuRow } from './useMenuRow';

/** Columns that every row keeps free when one of them needs it, so the texts line up. */
export interface MenuColumns {
  hasIcons: boolean;
  hasMarks: boolean;
}

interface MenuRowProps {
  item: MenuItem;
  /** Place in the whole menu, counted from 0. */
  index: number;
  rowCount: number;
  columns: MenuColumns;
  cursor: MenuCursor;
  onSelect: (item: MenuItem) => void;
}

function toneColor(theme: Theme, { tone }: MenuItem): string {
  return tone === MENU_ITEM_TONE.destructive ? theme.colors.errorText : theme.colors.textPrimary;
}

function rowStyle(theme: Theme, disabled: boolean): ViewStyle {
  const tokens = theme.components.menu;

  return {
    minHeight: tokens.itemMinHeight,
    paddingHorizontal: tokens.itemPaddingHorizontal,
    paddingVertical: tokens.itemPaddingVertical,
    borderRadius: Math.max(0, popoverInnerRadius(theme) - tokens.padding),
    opacity: disabled ? theme.opacity.disabled : 1,
  };
}

/** Comes at once, because it answers the user, and fades when the cursor goes on. */
function RowHighlight({ isOn, color }: { isOn: boolean; color: string }) {
  const { highlightOpacity, highlightFadeMs } = useTheme().components.menu;
  const strength = useTransition(isOn ? 1 : 0, { durationMs: isOn ? 0 : highlightFadeMs });
  const fillStyle = useAnimatedStyle(
    () => ({ opacity: highlightOpacity * strength.get() }),
    [highlightOpacity, strength],
  );

  return <Animated.View style={[styles.highlight, { backgroundColor: color }, fillStyle]} />;
}

/** The row next to the trigger comes first. */
function useRowArrival(index: number, rowCount: number) {
  const { itemShift, itemStaggerMs, itemDurationMs } = useTheme().components.menu;
  const { placement, isPlaced } = usePopoverSpot();
  const isBelow = placement === POPOVER_PLACEMENT.bottom;

  return useStaggeredArrival({
    order: isBelow ? index : rowCount - 1 - index,
    shift: isBelow ? -itemShift : itemShift,
    staggerMs: itemStaggerMs,
    durationMs: itemDurationMs,
    isHere: isPlaced,
  });
}

function IconColumn({ children }: { children: ReactNode }) {
  const { iconSize } = useTheme().components.menu;

  return (
    <View {...hiddenFromAccessibility} style={[styles.icon, { minWidth: iconSize }]}>
      {children}
    </View>
  );
}

function RowLabel({ label, color }: { label: string; color: string }) {
  const { typography, components } = useTheme();

  return (
    <View style={styles.label}>
      <Text style={[typography[components.menu.labelVariant], styles.text, { color }]}>
        {label}
      </Text>
    </View>
  );
}

function RowHint({ hint }: { hint: string }) {
  const { typography, components, colors } = useTheme();
  const look = [typography[components.menu.hintVariant], { color: colors.textSecondary }];

  return <Text style={[look, styles.text]}>{hint}</Text>;
}

function RowContent({ item, columns }: Pick<MenuRowProps, 'item' | 'columns'>) {
  const theme = useTheme();
  const { iconSize } = theme.components.menu;
  const color = toneColor(theme, item);

  return (
    <>
      {columns.hasIcons ? (
        <IconColumn>{renderIconSlot(item.icon, { color, size: iconSize })}</IconColumn>
      ) : null}
      <RowLabel label={item.label} color={color} />
      {item.hint ? <RowHint hint={item.hint} /> : null}
      {columns.hasMarks ? (
        <IconColumn>
          {item.selected ? (
            <SystemIcon name="check" size={iconSize} color={theme.colors.primaryText} />
          ) : null}
        </IconColumn>
      ) : null}
    </>
  );
}

export function MenuRow({ item, index, rowCount, columns, cursor, onSelect }: MenuRowProps) {
  const theme = useTheme();
  const disabled = item.disabled === true;
  const { isHighlighted, focusRingStyle, rowProps } = useMenuRow(index, cursor);
  const arrivalStyle = useRowArrival(index, rowCount);

  return (
    <Pressable
      {...rowProps}
      testID={item.testID}
      disabled={disabled}
      onPress={() => onSelect(item)}
      {...menuItemAccessibility(item)}
      style={[styles.row, rowStyle(theme, disabled), focusRingStyle]}
    >
      <RowHighlight isOn={isHighlighted && !disabled} color={toneColor(theme, item)} />
      <Animated.View style={[styles.content, { gap: theme.components.menu.itemGap }, arrivalStyle]}>
        <RowContent item={item} columns={columns} />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    justifyContent: 'center',
    overflow: 'hidden',
  },
  highlight: {
    ...StyleSheet.absoluteFill,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    alignItems: 'center',
  },
  /* Not `flex: 1`: in a card as wide as its content that would leave no room for the text. */
  label: {
    flexGrow: 1,
    flexShrink: 1,
    flexDirection: 'row',
  },
  text: {
    flexShrink: 1,
  },
});

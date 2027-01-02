import type React from 'react';
import { useCallback } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useColorTransition } from '../hooks/useColorTransition';
import { PressableScale } from '../primitives/PressableScale';
import { renderIconSlot, type IconSlot } from '../primitives/iconSlot';
import { useTheme } from '../theme';
import type { Theme } from '../theme/types';
import { FONT_WEIGHT } from '../tokens/fonts';
import type { BorderRadius } from '../tokens/spacing';
import { getHaptics } from '../utils/haptics';
import { resolveChipColors, type ChipColors } from './chip/chipColors';
import {
  CHIP_SHAPE,
  CHIP_SIZE,
  CHIP_VARIANT,
  type ChipShape,
  type ChipSize,
  type ChipVariant,
} from './chip/types';
import { accessibilityStateProps } from '../utils/accessibilityStateProps';
export type { ChipShape, ChipVariant } from './chip/types';

export interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  /**
   * Leading icon. Prefer a render function, which receives the chip's label
   * color (so it follows selection) and `theme.components.chip.iconFontSize`:
   * `icon={({ color, size }) => <SystemIcon name="check" color={color} size={size} />}`.
   * Nodes render as-is; emoji / text strings are kept for backwards
   * compatibility.
   */
  icon?: IconSlot;
  /** Render prop for a vector icon (e.g. Lucide). Takes precedence over `icon`. */
  renderIcon?: () => React.ReactNode;
  disabled?: boolean;
  size?: ChipSize;
  /**
   * Controls the chip's corner radius.
   * - `pill` (default): fully rounded capsule, matches most filter UIs.
   * - `rounded`: `borderRadius.lg` corners - a softer, card-like tag.
   * - `square`: `borderRadius.sm` corners - tightest, compact tag.
   * @default 'pill'
   */
  shape?: ChipShape;
  /**
   * Selection visual style.
   * - `solid`   (default): selected = filled with `primary`, bold contrast.
   * - `soft`:   selected = tinted `primaryLight` bg + `primaryText` text.
   *             Softer on AMOLED and matches DailyForma-style filters.
   * - `outline`: selected = transparent bg + `primaryText` border and text.
   * @default 'solid'
   */
  variant?: ChipVariant;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

const SHAPE_RADIUS: Record<ChipShape, BorderRadius> = {
  pill: 'full',
  rounded: 'lg',
  square: 'sm',
};

interface ChipBoxOptions {
  variant: ChipVariant;
  size: ChipSize;
  shape: ChipShape;
  disabled: boolean;
  colors: ChipColors;
}

function buildChipStyle(
  theme: Theme,
  { variant, size, shape, disabled, colors }: ChipBoxOptions,
  style: StyleProp<ViewStyle>,
): StyleProp<ViewStyle> {
  const tokens = theme.components.chip;
  const sizeTokens = tokens[size];

  return [
    styles.chip,
    {
      backgroundColor: colors.background,
      borderRadius: theme.borderRadius[SHAPE_RADIUS[shape]],
      borderWidth: variant === CHIP_VARIANT.outline ? tokens.outlineBorderWidth : 0,
      borderColor: colors.border,
      gap: tokens.gap,
      paddingVertical: sizeTokens.paddingVertical,
      paddingHorizontal: sizeTokens.paddingHorizontal,
      minHeight: sizeTokens.minHeight,
    },
    disabled && { opacity: theme.opacity.disabled },
    style,
  ];
}

interface ChipLeadingIconProps extends Pick<ChipProps, 'icon' | 'renderIcon'> {
  color: string;
}

function ChipLeadingIcon({ icon, renderIcon, color }: ChipLeadingIconProps) {
  const theme = useTheme();

  if (renderIcon) {
    return <>{renderIcon()}</>;
  }

  if (!icon) {
    return null;
  }

  return <>{renderIconSlot(icon, { color, size: theme.components.chip.iconFontSize })}</>;
}

interface ChipLabelProps {
  label: string;
  size: ChipSize;
  selected: boolean;
  color: string;
}

function ChipLabel({ label, size, selected, color }: ChipLabelProps) {
  const theme = useTheme();
  const typography = size === CHIP_SIZE.sm ? theme.typography.labelSmall : theme.typography.label;
  const fontWeight = selected ? FONT_WEIGHT.semiBold : FONT_WEIGHT.medium;

  const shownColor = useColorTransition(color);
  const colorStyle = useAnimatedStyle(() => ({ color: shownColor.get() }), [shownColor]);

  return (
    <Animated.Text
      style={[styles.label, typography, { color, fontWeight }, colorStyle]}
      numberOfLines={1}
    >
      {label}
    </Animated.Text>
  );
}

function useChipState({
  selected = false,
  onPress,
  disabled = false,
  size = CHIP_SIZE.md,
  shape = CHIP_SHAPE.pill,
  variant = CHIP_VARIANT.solid,
  style,
}: ChipProps) {
  const theme = useTheme();
  const colors = resolveChipColors(theme, variant, selected);

  const handlePress = useCallback(() => {
    getHaptics().light();
    onPress?.();
  }, [onPress]);

  return {
    selected,
    disabled,
    size,
    handlePress,
    labelColor: colors.label,
    containerStyle: buildChipStyle(theme, { variant, size, shape, disabled, colors }, style),
  };
}

/**
 * Selectable chip / filter tag with a themed keyboard focus ring.
 */
export function Chip(props: ChipProps) {
  const { label, icon, renderIcon, testID } = props;
  const chip = useChipState(props);

  return (
    <PressableScale
      testID={testID}
      style={chip.containerStyle}
      onPress={chip.handlePress}
      disabled={chip.disabled}
      {...accessibilityStateProps('button', { selected: chip.selected, disabled: chip.disabled })}
      accessibilityLabel={label}
    >
      <ChipLeadingIcon icon={icon} renderIcon={renderIcon} color={chip.labelColor} />
      <ChipLabel label={label} size={chip.size} selected={chip.selected} color={chip.labelColor} />
    </PressableScale>
  );
}

export interface ChipGroupProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/** Horizontal wrapping container for Chip components. */
export function ChipGroup({ children, style, testID }: ChipGroupProps) {
  const theme = useTheme();

  return (
    <View testID={testID} style={[styles.group, { gap: theme.components.chip.groupGap }, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    flexShrink: 1,
  },
  group: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});

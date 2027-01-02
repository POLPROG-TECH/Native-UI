import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import type { Theme } from '../../theme/types';
import { withAlpha } from '../../tokens/colorUtils';

export function popoverEdgeColor(theme: Theme): string {
  return withAlpha(theme.colors.textPrimary, theme.components.popover.edgeOpacity);
}

/** Half of the diagonal: how far a square on its corner sticks out of the card. */
export function arrowReach(theme: Theme): number {
  return theme.components.popover.arrowSize * Math.SQRT1_2;
}

/** The arrow needs its own room, or its tip would lie on the trigger. */
export function popoverOffset(theme: Theme, showArrow: boolean): number {
  const { offset } = theme.components.popover;

  return showArrow ? offset + arrowReach(theme) : offset;
}

/** The corner of whatever lies directly inside the line of the card. */
export function popoverInnerRadius(theme: Theme): number {
  const { radius, edgeWidth } = theme.components.popover;

  return Math.max(0, radius - edgeWidth);
}

/** Only points count: how high a share of the window is, is not known here. */
export function heightLimitOf(style: StyleProp<ViewStyle>): number {
  const maxHeight = StyleSheet.flatten(style)?.maxHeight;

  return typeof maxHeight === 'number' ? maxHeight : Infinity;
}

export function buildCardStyle(
  theme: Theme,
  widthLimit: number,
  style: StyleProp<ViewStyle>,
): ViewStyle {
  const tokens = theme.components.popover;
  const look: ViewStyle = {
    ...theme.elevation[tokens.elevation],
    backgroundColor: tokens.backgroundColor ?? theme.colors.surfaceElevated,
    borderColor: popoverEdgeColor(theme),
    borderWidth: tokens.edgeWidth,
    borderRadius: tokens.radius,
    maxWidth: tokens.maxWidth,
    ...StyleSheet.flatten(style),
  };
  const { maxWidth } = look;

  return {
    ...look,
    maxWidth: typeof maxWidth === 'number' ? Math.min(maxWidth, widthLimit) : maxWidth,
  };
}

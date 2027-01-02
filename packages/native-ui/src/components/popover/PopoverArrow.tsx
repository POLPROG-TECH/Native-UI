import { StyleSheet, View, type ColorValue, type ViewStyle } from 'react-native';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import { fromLeft } from './fromLeft';
import type { PopoverPosition } from './popoverPosition';
import { arrowReach, popoverEdgeColor } from './popoverStyles';
import { POPOVER_PLACEMENT } from './types';

const ARROW_ROUNDING = 0.2;

interface PopoverArrowProps {
  position: PopoverPosition;
  cardWidth: number;
  color: ColorValue | undefined;
}

/** A window over the outer half of the square, or its line would show inside of the card. */
function windowStyle(theme: Theme, { position, cardWidth }: PopoverArrowProps): ViewStyle {
  const { edgeWidth } = theme.components.popover;
  const reach = arrowReach(theme);
  const width = 2 * reach;
  const left = position.arrowX - reach - edgeWidth;
  const side = fromLeft({ left, width, containerWidth: cardWidth - 2 * edgeWidth });

  return position.placement === POPOVER_PLACEMENT.bottom
    ? { ...side, top: -reach, width, height: reach }
    : { ...side, bottom: -reach, width, height: reach };
}

function squareStyle(theme: Theme, { position, color }: PopoverArrowProps): ViewStyle {
  const { arrowSize, edgeWidth } = theme.components.popover;
  const reach = arrowReach(theme);
  const half = arrowSize / 2;
  const place =
    position.placement === POPOVER_PLACEMENT.bottom
      ? { top: reach - half }
      : { bottom: reach - half };

  return {
    ...place,
    width: arrowSize,
    height: arrowSize,
    borderRadius: arrowSize * ARROW_ROUNDING,
    borderWidth: edgeWidth,
    borderColor: popoverEdgeColor(theme),
    backgroundColor: color,
  };
}

export function PopoverArrow(props: PopoverArrowProps) {
  const theme = useTheme();

  return (
    <View {...hiddenFromAccessibility} style={[styles.window, windowStyle(theme, props)]}>
      <View style={[styles.square, squareStyle(theme, props)]} />
    </View>
  );
}

const styles = StyleSheet.create({
  window: {
    position: 'absolute',
    alignItems: 'center',
    overflow: 'hidden',
    pointerEvents: 'none',
  },
  square: {
    position: 'absolute',
    transform: [{ rotate: '45deg' }],
  },
});

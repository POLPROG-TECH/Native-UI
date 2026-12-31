import {
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { TOOLTIP_PLACEMENT, type TooltipPlacement, type TooltipPosition } from './tooltipPosition';

const FULL = '100%';

function anchorStyle(theme: Theme, placement: TooltipPlacement): ViewStyle {
  const { offset } = theme.components.tooltip;

  return placement === TOOLTIP_PLACEMENT.top
    ? { bottom: FULL, marginBottom: offset }
    : { top: FULL, marginTop: offset };
}

function bubbleStyle(theme: Theme, position: TooltipPosition | null): StyleProp<ViewStyle> {
  const tokens = theme.components.tooltip;

  return [
    theme.elevation[tokens.elevation],
    {
      paddingHorizontal: tokens.paddingHorizontal,
      paddingVertical: tokens.paddingVertical,
      borderRadius: tokens.radius,
      backgroundColor: theme.colors.inverseSurface,
    },
    position ? { transform: [{ translateX: position.shiftX }] } : styles.unmeasured,
  ];
}

export interface TooltipBubbleProps {
  content: string;
  placement: TooltipPlacement;
  position: TooltipPosition | null;
  onLayout: (event: LayoutChangeEvent) => void;
  testID: string | undefined;
}

export function TooltipBubble(props: TooltipBubbleProps) {
  const { position } = props;
  const theme = useTheme();
  const typography = theme.typography[theme.components.tooltip.textVariant];
  const placement = position?.placement ?? props.placement;

  return (
    <View style={[styles.anchor, { zIndex: theme.zIndex.overlay }, anchorStyle(theme, placement)]}>
      <View style={[styles.room, { width: theme.components.tooltip.maxWidth }]}>
        <View
          testID={props.testID}
          role="tooltip"
          onLayout={props.onLayout}
          style={bubbleStyle(theme, position)}
        >
          <Text style={[typography, styles.text, { color: theme.colors.onInverseSurface }]}>
            {props.content}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  /*
   * Not `left: '50%'`: on phones that is half of the column around the trigger,
   * not of the trigger.
   */
  anchor: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    pointerEvents: 'none',
  },
  room: {
    alignItems: 'center',
  },
  text: {
    textAlign: 'center',
  },
  unmeasured: {
    opacity: 0,
  },
});

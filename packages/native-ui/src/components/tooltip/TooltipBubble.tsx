import {
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { MOTION_KIND } from '../../tokens/motion';
import { TOOLTIP_PLACEMENT, type TooltipPlacement, type TooltipPosition } from './tooltipPosition';

const FULL = '100%';
const ARROW_ROUNDING = 0.2;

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
  /** `false` while the bubble fades out. */
  isVisible: boolean;
  /** Just there, without a move: the user has been reading another tooltip. */
  isInstant: boolean;
  placement: TooltipPlacement;
  position: TooltipPosition | null;
  onLayout: (event: LayoutChangeEvent) => void;
  testID: string | undefined;
}

/** Grows out of the trigger. Waits for the position, which would otherwise jump into place. */
function useBubbleMotion(isShown: boolean, isInstant: boolean) {
  const { enterScale, enterDurationMs, exitDurationMs } = useTheme().components.tooltip;
  const enterMs = isInstant ? 0 : enterDurationMs;
  const progress = useTransition(isShown ? 1 : 0, {
    durationMs: isShown ? enterMs : exitDurationMs,
    spring: isShown ? MOTION_KIND.pop : undefined,
    from: 0,
  });

  return useAnimatedStyle(
    () => ({
      opacity: Math.min(1, progress.get()),
      transform: [{ scale: enterScale + (1 - enterScale) * progress.get() }],
    }),
    [enterScale, progress],
  );
}

/** A square on its corner, half of it behind the bubble. */
function arrowStyle(theme: Theme, placement: TooltipPlacement, shiftX: number): ViewStyle {
  const { arrowSize } = theme.components.tooltip;
  const side = placement === TOOLTIP_PLACEMENT.top ? 'bottom' : 'top';

  return {
    [side]: -arrowSize / 2,
    width: arrowSize,
    height: arrowSize,
    borderRadius: arrowSize * ARROW_ROUNDING,
    backgroundColor: theme.colors.inverseSurface,
    transform: [{ translateX: shiftX }, { rotate: '45deg' }],
  };
}

type BubbleTextProps = Pick<TooltipBubbleProps, 'content' | 'position' | 'onLayout' | 'testID'>;

function BubbleText({ content, position, onLayout, testID }: BubbleTextProps) {
  const theme = useTheme();
  const typography = theme.typography[theme.components.tooltip.textVariant];

  return (
    <View testID={testID} role="tooltip" onLayout={onLayout} style={bubbleStyle(theme, position)}>
      <Text style={[typography, styles.text, { color: theme.colors.onInverseSurface }]}>
        {content}
      </Text>
    </View>
  );
}

export function TooltipBubble(props: TooltipBubbleProps) {
  const { position } = props;
  const theme = useTheme();
  const placement = position?.placement ?? props.placement;
  const motionStyle = useBubbleMotion(props.isVisible && position !== null, props.isInstant);

  return (
    <View style={[styles.anchor, { zIndex: theme.zIndex.overlay }, anchorStyle(theme, placement)]}>
      <Animated.View
        style={[
          styles.room,
          { width: theme.components.tooltip.maxWidth },
          placement === TOOLTIP_PLACEMENT.top ? styles.growsUp : styles.growsDown,
          motionStyle,
        ]}
      >
        <BubbleText {...props} />
        {position && (
          <View style={[styles.arrow, arrowStyle(theme, placement, position.arrowShiftX)]} />
        )}
      </Animated.View>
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
  arrow: {
    position: 'absolute',
  },
  growsUp: {
    transformOrigin: 'bottom',
  },
  growsDown: {
    transformOrigin: 'top',
  },
  text: {
    textAlign: 'center',
  },
  unmeasured: {
    opacity: 0,
  },
});

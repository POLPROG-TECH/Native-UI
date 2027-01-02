import { StyleSheet, type StyleProp, type ViewProps, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { DragArea } from '../../gestures/DragArea';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { dragSurfaceStyle } from '../../utils/dragSurface';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import type { ToastPlacement } from './stackLayout';
import { buildToastContentStyle, buildToastSurfaceStyle, resolveAccent } from './toastAppearance';
import { ToastContent } from './ToastContent';
import { useToastLifecycle, type DismissRules } from './toastLifecycle';
import { toastStore } from './toastStore';
import {
  TOAST_POSITION,
  TOAST_VARIANT,
  type ActiveToast,
  type ToastId,
  type ToastPosition,
} from './types';
import type { StackAttention } from './useStackAttention';
import { OUTWARD, useToastDrag, type ToastDragInput } from './useToastDrag';
import { useToastMotion } from './useToastMotion';

export interface ToastCardProps {
  toast: ActiveToast;
  position: ToastPosition;
  /** 0 is the newest toast. */
  index: number;
  placement: ToastPlacement;
  rules: DismissRules;
  swipeToDismiss: boolean;
  attention: StackAttention;
  onMeasure: (id: ToastId, height: number) => void;
}

/** A card that shows only its edge still takes a tap, which opens the stack. */
function touchProps(placement: ToastPlacement, isLeaving: boolean): ViewProps {
  if (!placement.isVisible) {
    return { pointerEvents: 'none', ...hiddenFromAccessibility };
  }

  if (isLeaving) {
    return { pointerEvents: 'none' };
  }

  return { pointerEvents: placement.isReadable ? 'auto' : 'box-only' };
}

function useCardMotion(props: ToastCardProps) {
  const { toast, attention, placement } = props;
  const { id, isLeaving, dismissible = true } = toast;
  const outward = props.position === TOAST_POSITION.top ? OUTWARD.up : OUTWARD.down;
  const drag: ToastDragInput = {
    outward,
    canDismiss: props.swipeToDismiss && dismissible,
    onHold: (isHeld) => attention.hold(id, isHeld),
    onTap: attention.tap,
    onDismiss: () => toastStore.dismiss(id),
  };
  const { plan, dragOffset } = useToastDrag(drag, isLeaving);

  return { plan, ...useToastMotion({ placement, isLeaving, outward, dragOffset }) };
}

function buildCardStyle(
  theme: Theme,
  { variant = TOAST_VARIANT.default, accent }: ActiveToast,
  position: ToastPosition,
): StyleProp<ViewStyle> {
  return [
    styles.card,
    position === TOAST_POSITION.top ? styles.fromTop : styles.fromBottom,
    theme.elevation.lg,
    buildToastSurfaceStyle(theme, resolveAccent(variant, theme, accent)),
    dragSurfaceStyle(),
  ];
}

export function ToastCard(props: ToastCardProps) {
  const { toast, placement, attention, onMeasure } = props;
  const theme = useTheme();
  const { plan, cardStyle, contentStyle } = useCardMotion(props);
  const { exitDurationMs, edgeWidth } = theme.components.toast;
  const edges = 2 * edgeWidth;

  useToastLifecycle(toast, {
    rules: props.rules,
    isPaused: attention.isPaused,
    hasNewer: props.index > 0,
    exitMs: theme.reduceAnimations ? 0 : exitDurationMs,
  });

  return (
    <DragArea
      plan={plan}
      style={[buildCardStyle(theme, toast, props.position), cardStyle]}
      /* Not `accessible`: that would hide the action button from VoiceOver and TalkBack. */
      accessibilityLiveRegion="polite"
      onFocus={() => attention.focus(toast.id, true)}
      onBlur={() => attention.focus(toast.id, false)}
      {...touchProps(placement, toast.isLeaving)}
    >
      <Animated.View
        style={[styles.content, buildToastContentStyle(theme), contentStyle]}
        onLayout={(event) => onMeasure(toast.id, event.nativeEvent.layout.height + edges)}
      >
        <ToastContent toast={toast} isInteractive={placement.isVisible && !toast.isLeaving} />
      </Animated.View>
    </DragArea>
  );
}

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
  /* A smaller card behind keeps the edge that sticks out where it belongs. */
  fromTop: {
    top: 0,
    transformOrigin: 'bottom',
  },
  fromBottom: {
    bottom: 0,
    transformOrigin: 'top',
  },
  content: {
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

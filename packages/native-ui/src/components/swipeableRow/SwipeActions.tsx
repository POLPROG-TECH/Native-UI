import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { FOCUS_RING_PLACEMENT, usePlacedFocusRing } from '../../hooks/usePlacedFocusRing';
import { renderIconSlot } from '../../primitives/iconSlot';
import { useTheme } from '../../theme';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import { actionLook } from './actionLook';
import { ROW_SIDE, type RowSide } from './swipeMath';
import { SWIPE_ACTION_TONE, type SwipeAction } from './types';
import type { RowPlace } from './useRowSwipe';

/** A screen reader passes over what is transparent, and this much nobody sees around the row. */
const BARELY_THERE = 0.02;

export interface SwipeActionsProps {
  side: RowSide;
  /** From the row outwards. */
  actions: ReadonlyArray<SwipeAction>;
  place: RowPlace;
  /** Keeps the actions in their open place under the row, where a screen reader finds them. */
  isReachable: boolean;
  /** How many other actions a screen reader reads between the row and these. */
  readAfter: number;
  onRun: (action: SwipeAction) => void;
  onFocusChange: (isFocused: boolean) => void;
}

interface ActionProps extends Omit<SwipeActionsProps, 'actions'> {
  action: SwipeAction;
  /** Counted from the row outwards. */
  index: number;
  count: number;
}

/**
 * Of views that start at the same point Android reads the tallest first. At equal
 * heights the width of a label would decide, and an action could come before its row.
 */
function readingOrder({ isReachable, readAfter, index }: ActionProps) {
  return isReachable && { bottom: StyleSheet.hairlineWidth * (readAfter + index + 1) };
}

/**
 * Every action is as wide as the row and shows only as much as the row and the
 * next action leave uncovered. So nothing but transforms changes under the finger.
 */
function useActionStyle(props: ActionProps) {
  const { side, index, count, place, isReachable } = props;
  const { actionWidth } = useTheme().components.swipeableRow;
  const { offset, full, width } = place;
  const rest = isReachable
    ? { uncovered: actionWidth * count, opacity: BARELY_THERE }
    : { uncovered: 0, opacity: 0 };
  const isLeft = side === ROW_SIDE.left;
  const isOutermost = index === count - 1;

  const placeStyle = useAnimatedStyle(() => {
    const pulled = isLeft ? offset.get() : -offset.get();
    const uncovered = Math.max(rest.uncovered, pulled);
    const share = (count - index) / count;
    const edge = uncovered * (isOutermost ? share + (1 - share) * full.get() : share);
    const hidden = width.get() - edge;

    return {
      opacity: pulled > 0 ? 1 : rest.opacity,
      transform: [{ translateX: isLeft ? -hidden : hidden }],
    };
  }, [offset, full, width, isLeft, isOutermost, count, index, rest.uncovered, rest.opacity]);

  return [readingOrder(props), placeStyle];
}

function useContentStyle({ side, count, place }: ActionProps) {
  const { actionWidth, hiddenActionScale } = useTheme().components.swipeableRow;
  const { offset } = place;
  const isLeft = side === ROW_SIDE.left;
  const total = actionWidth * count;

  return useAnimatedStyle(() => {
    const uncovered = Math.max(0, isLeft ? offset.get() : -offset.get());
    const progress = Math.min(1, uncovered / total);

    return {
      opacity: progress,
      transform: [{ scale: hiddenActionScale + (1 - hiddenActionScale) * progress }],
    };
  }, [offset, isLeft, total, hiddenActionScale]);
}

function ActionContent({ action, ink }: { action: SwipeAction; ink: string }) {
  const { components, typography } = useTheme();
  const { iconSize } = components.swipeableRow;

  return (
    <>
      {action.icon ? (
        <View {...hiddenFromAccessibility}>
          {renderIconSlot(action.icon, { color: ink, size: iconSize })}
        </View>
      ) : null}
      <Text numberOfLines={1} style={[typography.caption, styles.label, { color: ink }]}>
        {action.label}
      </Text>
    </>
  );
}

function SwipeActionButton(props: ActionProps) {
  const { action, side, onRun, onFocusChange } = props;
  const theme = useTheme();
  const { actionWidth, actionGap } = theme.components.swipeableRow;
  const { fill, ink } = actionLook(theme, action.tone ?? SWIPE_ACTION_TONE.neutral);
  const { focusProps, focusRingStyle } = usePlacedFocusRing(FOCUS_RING_PLACEMENT.inset);

  return (
    <Animated.View style={[styles.action, { backgroundColor: fill }, useActionStyle(props)]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={action.label}
        testID={action.testID}
        onPress={() => onRun(action)}
        onFocus={(event) => {
          focusProps.onFocus(event);
          onFocusChange(true);
        }}
        onBlur={(event) => {
          focusProps.onBlur(event);
          onFocusChange(false);
        }}
        style={[styles.button, SIDE_STYLE[side], { width: actionWidth }, focusRingStyle]}
      >
        <Animated.View style={[styles.content, { gap: actionGap }, useContentStyle(props)]}>
          <ActionContent action={action} ink={ink} />
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

export function SwipeActions({ actions, ...rest }: SwipeActionsProps) {
  return actions.map((action, index) => (
    <SwipeActionButton
      {...rest}
      key={action.id}
      action={action}
      index={index}
      count={actions.length}
    />
  ));
}

const styles = StyleSheet.create({
  action: {
    ...StyleSheet.absoluteFill,
  },
  button: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  atLeft: {
    left: 0,
  },
  atRight: {
    right: 0,
  },
  content: {
    alignItems: 'center',
  },
  label: {
    textAlign: 'center',
  },
});

/** Next to the row, which is the other side of an action that is as wide as the row. */
const SIDE_STYLE: Record<RowSide, ViewStyle> = { left: styles.atRight, right: styles.atLeft };

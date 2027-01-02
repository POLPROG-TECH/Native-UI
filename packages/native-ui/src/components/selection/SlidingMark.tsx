import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';
import { leftToRightProps } from '../../utils/leftToRightProps';
import type { SlidingSpan } from './useSlidingSpan';

interface SlidingMarkProps {
  span: SlidingSpan;
  style: StyleProp<ViewStyle>;
  /** Whether the mark covers the whole item. Without it `style` says how high it is and where. */
  fillsItem?: boolean;
  /** Smaller than 1 while a finger holds the mark. @default 1 */
  scale?: number;
}

/**
 * The one mark that slides between the items of a row. Items report their
 * distance from the left edge also in a right-to-left app. The layer must not
 * be flattened: on Android the shadow would lift the mark above the labels.
 */
export function SlidingMark({ span, style, fillsItem = false, scale = 1 }: SlidingMarkProps) {
  const { box, left, right } = span;
  const { duration } = useTheme();
  const held = useTransition(scale, { durationMs: duration.fast, spring: MOTION_KIND.touch });
  const animatedStyle = useAnimatedStyle(
    () => ({
      width: Math.max(0, right.get() - left.get()),
      transform: [{ translateX: left.get() }, { scale: held.get() }],
    }),
    [left, right, held],
  );

  if (!box) {
    return null;
  }

  const itemStyle = fillsItem && { top: box.y, height: box.height };

  return (
    <View {...leftToRightProps(styles.layer)} collapsable={false}>
      <Animated.View style={[styles.mark, style, itemStyle, animatedStyle]} />
    </View>
  );
}

const styles = StyleSheet.create({
  layer: {
    ...StyleSheet.absoluteFill,
    pointerEvents: 'none',
  },
  mark: {
    position: 'absolute',
    left: 0,
  },
});

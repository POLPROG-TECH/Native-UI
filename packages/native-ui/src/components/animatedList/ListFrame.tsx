import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';
import { UNPLACED } from './useRowMotion';

interface ListFrameProps {
  /** Height of the rows, `UNPLACED` while they still lie in the normal flow. */
  total: number;
  gap: number;
  style: StyleProp<ViewStyle>;
  testID: string | undefined;
  /** Next to the rows, because a list may hold nothing else. */
  message?: ReactNode;
  children: ReactNode;
}

/** As high as its rows, and it grows and shrinks together with them. */
export function ListFrame(props: ListFrameProps) {
  const { total, gap, style, testID, message, children } = props;
  const { moveDurationMs: durationMs } = useTheme().components.animatedList;
  const height = useTransition(total, { durationMs, spring: MOTION_KIND.grow, unset: UNPLACED });
  const heightStyle = useAnimatedStyle(
    () => ({ height: height.get() === UNPLACED ? 'auto' : Math.max(0, height.get()) }),
    [height],
  );

  return (
    <View style={style} testID={testID}>
      <Animated.View role="list" style={[{ gap }, heightStyle]}>
        {children}
      </Animated.View>
      {message}
    </View>
  );
}

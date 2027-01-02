import type { ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  type GestureResponderEvent,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { useMoveTo } from '../../hooks/useTransition';
import { useTheme } from '../../theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface FadePressableProps extends Omit<PressableProps, 'style' | 'children'> {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}

/** What the row looks like at rest. A disabled one is dimmed already. */
function restOpacityOf(style: StyleProp<ViewStyle>): number {
  const opacity = StyleSheet.flatten(style)?.opacity;

  return typeof opacity === 'number' ? opacity : 1;
}

/** A row or a text button that dims at the touch and fades back when it is let go. */
export function FadePressable(props: FadePressableProps) {
  const { style, children, onPressIn, onPressOut, ...rest } = props;
  const { opacity, duration } = useTheme();
  const moveTo = useMoveTo();
  const strength = useSharedValue(1);
  const restOpacity = restOpacityOf(style);
  const fadeStyle = useAnimatedStyle(
    () => ({ opacity: restOpacity * strength.get() }),
    [restOpacity, strength],
  );
  const handlePressIn = (event: GestureResponderEvent) => {
    strength.set(opacity.pressed);
    onPressIn?.(event);
  };

  const handlePressOut = (event: GestureResponderEvent) => {
    strength.set(moveTo(1, { durationMs: duration.normal }));
    onPressOut?.(event);
  };

  return (
    <AnimatedPressable
      {...rest}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[style, fadeStyle]}
    >
      {children}
    </AnimatedPressable>
  );
}

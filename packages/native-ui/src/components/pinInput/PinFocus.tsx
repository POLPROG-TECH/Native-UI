import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { usePresence } from '../../hooks/usePresence';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';

/** The ring starts a little wider than the cell and closes around it. */
const RING_START_SCALE = 1.12;

export interface PinRingProps {
  isShown: boolean;
  invalid: boolean;
}

/** An unseen ring is not mounted: wider than its cell, it would still widen the screen. */
export function PinRing(props: PinRingProps) {
  const { digitDurationMs } = useTheme().components.pinInput;

  return usePresence(props.isShown, digitDurationMs) ? <Ring {...props} /> : null;
}

function Ring({ isShown, invalid }: PinRingProps) {
  const { colors, components } = useTheme();
  const { activeBorderWidth, cellBorderWidth, cellRadius, digitDurationMs } = components.pinInput;
  const progress = useTransition(isShown ? 1 : 0, {
    durationMs: digitDurationMs,
    spring: isShown ? MOTION_KIND.touch : undefined,
    from: 0,
  });
  const closeStyle = useAnimatedStyle(
    () => ({
      opacity: Math.min(1, progress.get()),
      transform: [{ scale: RING_START_SCALE + (1 - RING_START_SCALE) * progress.get() }],
    }),
    [progress],
  );

  return (
    <Animated.View
      style={[
        styles.ring,
        {
          inset: -cellBorderWidth,
          borderRadius: cellRadius,
          borderWidth: activeBorderWidth,
          borderColor: invalid ? colors.error : colors.primaryControl,
        },
        closeStyle,
      ]}
    />
  );
}

/** The real caret is hidden together with the text field that lies over the cells. */
export function PinCaret() {
  const { colors, components, reduceAnimations } = useTheme();
  const { caretWidth, caretHeight, caretBlinkMs } = components.pinInput;
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.set(1);

    if (!reduceAnimations) {
      const fade = { duration: caretBlinkMs, easing: Easing.inOut(Easing.ease) };

      opacity.set(withRepeat(withTiming(0, fade), -1, true));
    }
  }, [opacity, caretBlinkMs, reduceAnimations]);

  const blinkStyle = useAnimatedStyle(() => ({ opacity: opacity.get() }), [opacity]);

  return (
    <Animated.View
      style={[
        {
          width: caretWidth,
          height: caretHeight,
          borderRadius: caretWidth / 2,
          backgroundColor: colors.primaryControl,
        },
        blinkStyle,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  ring: {
    position: 'absolute',
  },
});

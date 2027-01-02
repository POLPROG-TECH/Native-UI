import { useTheme } from '@polprog/native-ui';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

const DOTS = [0, 1, 2] as const;
const DOT_SIZE = 7;
const BEAT_MS = 420;
const STAGGER_MS = 140;
const RISE = -3;
const RESTING_OPACITY = 0.4;

function Dot({ index }: { index: number }) {
  const { borderRadius, colors, reduceAnimations } = useTheme();
  const beat = useSharedValue(0);

  useEffect(() => {
    if (reduceAnimations) {
      return;
    }

    beat.set(
      withDelay(index * STAGGER_MS, withRepeat(withTiming(1, { duration: BEAT_MS }), -1, true)),
    );
  }, [beat, index, reduceAnimations]);

  const style = useAnimatedStyle(
    () => ({
      opacity: RESTING_OPACITY + (1 - RESTING_OPACITY) * beat.get(),
      transform: [{ translateY: RISE * beat.get() }],
    }),
    [beat],
  );

  return (
    <Animated.View
      style={[
        styles.dot,
        { backgroundColor: colors.textSecondary, borderRadius: borderRadius.full },
        style,
      ]}
    />
  );
}

export function TypingBubble({ name }: { name: string }) {
  const { borderRadius, colors, spacing } = useTheme();

  return (
    <View
      accessible
      role="status"
      accessibilityLabel={`${name} is typing`}
      style={[
        styles.bubble,
        {
          backgroundColor: colors.surfaceSecondary,
          borderBottomStartRadius: borderRadius.sm,
          borderRadius: borderRadius.xl,
          padding: spacing.md,
        },
      ]}
      testID="typing"
    >
      {DOTS.map((index) => (
        <Dot key={index} index={index} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    gap: DOT_SIZE - 2,
  },
  dot: {
    height: DOT_SIZE,
    width: DOT_SIZE,
  },
});

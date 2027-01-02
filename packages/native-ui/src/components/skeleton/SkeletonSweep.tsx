import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { withAlpha } from '../../tokens/colorUtils';
import { SKELETON_ANIMATION } from '../../tokens/components/controls';
import { leftToRightProps } from '../../utils/leftToRightProps';
import { isRightToLeft } from '../../utils/rightToLeft';

const LIGHT_ALPHA = { light: 0.7, dark: 0.14 } as const;

/** The light is gone for the last part of each round, so the eye gets a rest. */
const PASS_SHARE = 0.75;

function sweepColorOf({ colors, components, isDark }: Theme): string {
  const { light, dark } = LIGHT_ALPHA;
  const shine = isDark
    ? withAlpha(colors.textPrimary, dark)
    : withAlpha(colors.surfaceElevated, light);

  return components.skeleton.sweepColor ?? shine;
}

/** One pass after another, with a pause in between. */
function usePass(blockWidth: number) {
  const { sweepRadius, sweepDurationMs } = useTheme().components.skeleton;
  const round = useSharedValue(0);
  const way = blockWidth + 2 * sweepRadius;
  const isMirrored = isRightToLeft();

  useEffect(() => {
    const pass = withTiming(1, { duration: sweepDurationMs, easing: Easing.linear });

    round.set(0);
    round.set(withRepeat(pass, -1, false));
  }, [round, sweepDurationMs]);

  return useAnimatedStyle(() => {
    const passed = Math.min(1, round.get() / PASS_SHARE);
    const fromLeft = isMirrored ? 1 - passed : passed;

    return { transform: [{ translateX: fromLeft * way - sweepRadius }] };
  }, [round, way, sweepRadius, isMirrored]);
}

/** The soft shadow of a line without a width, which every platform draws without a gradient. */
function SweepLight({ blockWidth }: { blockWidth: number }) {
  const theme = useTheme();
  const { sweepRadius } = theme.components.skeleton;
  const passStyle = usePass(blockWidth);
  const boxShadow = `0 0 ${sweepRadius}px ${sweepRadius / 2}px ${sweepColorOf(theme)}`;

  return <Animated.View style={[styles.line, { boxShadow }, passStyle]} />;
}

/** A band of light that passes over the block in the reading direction. */
export function SkeletonSweep() {
  const { reduceAnimations, components } = useTheme();
  const [blockWidth, setBlockWidth] = useState(0);

  if (reduceAnimations || components.skeleton.animation !== SKELETON_ANIMATION.sweep) {
    return null;
  }

  return (
    <View
      {...leftToRightProps(styles.cover)}
      onLayout={(event) => setBlockWidth(event.nativeEvent.layout.width)}
    >
      {blockWidth > 0 && <SweepLight blockWidth={blockWidth} />}
    </View>
  );
}

const styles = StyleSheet.create({
  cover: {
    ...StyleSheet.absoluteFill,
    pointerEvents: 'none',
  },
  line: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: 1,
  },
});

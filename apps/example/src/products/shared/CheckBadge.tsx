import { SystemIcon, useTheme } from '@polprog/native-ui';
import { StyleSheet } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { useAllowedMotion } from './useAllowedMotion';

const BADGE_SIZE = 88;

/** The big check mark of a finished task. */
export function CheckBadge({ fill, ink }: { fill: string; ink: string }) {
  const { borderRadius } = useTheme();

  return (
    <Animated.View
      entering={useAllowedMotion(ZoomIn.springify())}
      style={[styles.badge, { backgroundColor: fill, borderRadius: borderRadius.full }]}
    >
      <SystemIcon name="check" size={BADGE_SIZE / 2} color={ink} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    alignSelf: 'center',
    height: BADGE_SIZE,
    justifyContent: 'center',
    width: BADGE_SIZE,
  },
});

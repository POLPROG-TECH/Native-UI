import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { TRACK_LOOK, type TrackLook } from '../../tokens/components/track';

const DOT_SHARE = 0.5;

export function trackColorOf({ colors }: Theme, look: TrackLook): string {
  return look === TRACK_LOOK.soft ? colors.border : colors.controlTrack;
}

export interface TrackEndProps {
  look: TrackLook;
  color: string;
  /** Height of the track. It may grow while the track is held, the dot stays in the middle. */
  height: number;
}

/** A soft track is hard to see on its own, so a dot shows how far it goes. */
export function TrackEnd({ look, color, height }: TrackEndProps) {
  const { borderRadius } = useTheme();
  const size = height * DOT_SHARE;

  if (look !== TRACK_LOOK.soft) {
    return null;
  }

  return (
    <View
      style={[
        styles.dot,
        {
          marginTop: -size / 2,
          end: (height - size) / 2,
          width: size,
          height: size,
          borderRadius: borderRadius.full,
          backgroundColor: color,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  dot: {
    position: 'absolute',
    top: '50%',
  },
});

import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import type { Theme } from '../../theme/types';

export function buildTrackStyle(
  theme: Theme,
  disabled: boolean,
  style: StyleProp<ViewStyle>,
): StyleProp<ViewStyle> {
  const tokens = theme.components.segmentedControl;

  return [
    styles.track,
    {
      padding: tokens.trackPadding,
      borderRadius: tokens.trackRadius,
      backgroundColor: tokens.trackColor ?? theme.colors.surfaceSecondary,
    },
    disabled && { opacity: theme.opacity.disabled },
    style,
  ];
}

export function buildThumbStyle(theme: Theme): ViewStyle {
  const tokens = theme.components.segmentedControl;

  return {
    borderRadius: tokens.thumbRadius,
    backgroundColor: tokens.thumbColor ?? theme.colors.surfaceSelected,
    ...theme.elevation[tokens.thumbElevation],
  };
}

interface SegmentLook {
  /** Whether the segment draws the thumb by itself. */
  raised: boolean;
  dimmed: boolean;
}

export function buildSegmentStyle(
  theme: Theme,
  { raised, dimmed }: SegmentLook,
  segmentStyle: StyleProp<ViewStyle>,
): StyleProp<ViewStyle> {
  const tokens = theme.components.segmentedControl;

  return [
    styles.segment,
    {
      gap: tokens.segmentGap,
      minHeight: tokens.segmentMinHeight,
      paddingVertical: tokens.segmentPaddingVertical,
      paddingHorizontal: tokens.segmentPaddingHorizontal,
      borderRadius: tokens.thumbRadius,
    },
    raised && buildThumbStyle(theme),
    dimmed && { opacity: theme.opacity.disabled },
    segmentStyle,
  ];
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
  },
  segment: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

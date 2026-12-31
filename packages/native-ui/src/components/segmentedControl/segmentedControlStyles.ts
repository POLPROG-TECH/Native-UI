import { StyleSheet, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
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

interface SegmentLook {
  selected: boolean;
  dimmed: boolean;
}

export function buildSegmentStyle(
  theme: Theme,
  { selected, dimmed }: SegmentLook,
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
    selected && [
      { backgroundColor: tokens.thumbColor ?? theme.colors.surfaceSelected },
      theme.elevation[tokens.thumbElevation],
    ],
    dimmed && { opacity: theme.opacity.disabled },
    segmentStyle,
  ];
}

export function buildSegmentLabelStyle(
  theme: Theme,
  selected: boolean,
  labelStyle: StyleProp<TextStyle>,
): StyleProp<TextStyle> {
  return [
    theme.typography[theme.components.segmentedControl.labelVariant],
    { color: selected ? theme.colors.textPrimary : theme.colors.textSecondary },
    labelStyle,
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

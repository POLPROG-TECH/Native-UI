import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '../theme';
import { accessibilityValueProps } from '../utils/accessibilityValueProps';
import { isOneOf } from '../utils/isOneOf';
import { ProgressFill } from './progressBar/ProgressFill';
import { clampProgress, progressAccessibilityValue } from './progressBar/progressValue';
import { PROGRESS_BAR_COLOR } from './progressBar/types';

export type { ProgressBarColor } from './progressBar/types';

export interface ProgressBarProps {
  /** Progress value from 0 to 1 */
  value?: number;
  /** Alias for `value`. When both are provided, `value` wins. */
  progress?: number;
  /** A `ProgressBarColor` by name (`'primary'`, `'success'`, `'warning'`, `'error'`) or any color. */
  color?: string;
  /** Height in points. @default theme.components.progressBar.height (8) */
  height?: number;
  /** What is measured, like "Storage used". Without it a screen reader reads only a percentage. */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  /** Test ID of the track; the fill receives `{testID}-fill`. */
  testID?: string;
}

function trackStyle(height: number, backgroundColor: string): ViewStyle {
  return { height, borderRadius: height / 2, backgroundColor };
}

/**
 * Horizontal progress bar with semantic color support.
 */
export function ProgressBar({
  value,
  progress,
  color = PROGRESS_BAR_COLOR.primary,
  height: heightProp,
  accessibilityLabel,
  style,
  testID,
}: ProgressBarProps) {
  const theme = useTheme();
  const height = heightProp ?? theme.components.progressBar.height;
  const fraction = clampProgress(value ?? progress ?? 0);

  return (
    <View
      testID={testID}
      style={[styles.track, trackStyle(height, theme.colors.controlTrack), style]}
      accessible
      accessibilityRole="progressbar"
      {...accessibilityValueProps(progressAccessibilityValue(fraction))}
      accessibilityLabel={accessibilityLabel}
    >
      <ProgressFill
        fraction={fraction}
        color={isOneOf(PROGRESS_BAR_COLOR, color) ? theme.colors[color] : color}
        height={height}
        testID={testID ? `${testID}-fill` : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    overflow: 'hidden',
  },
});

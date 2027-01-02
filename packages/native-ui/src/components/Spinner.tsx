import {
  View,
  ActivityIndicator,
  Text,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '../theme';
import { hiddenFromAccessibility } from '../utils/hiddenFromAccessibility';
import { SPINNER_SIZE, type SpinnerSize } from './spinner/types';

export interface SpinnerProps {
  /** Optional loading label shown below the spinner */
  label?: string;
  /** Spinner size (default: 'large') */
  size?: SpinnerSize;
  /** Accessible name; defaults to `label`, then to "Loading". */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

function SpinnerLabel({ label }: { label: string }) {
  const theme = useTheme();

  return (
    <Text
      style={[
        theme.typography.body,
        {
          color: theme.colors.textSecondary,
          marginTop: theme.components.spinner.labelMarginTop,
        },
      ]}
    >
      {label}
    </Text>
  );
}

/**
 * Full-screen centered loading spinner with optional label.
 */
export function Spinner({
  label,
  size = SPINNER_SIZE.large,
  accessibilityLabel,
  style,
  testID,
}: SpinnerProps) {
  const theme = useTheme();

  return (
    <View
      testID={testID}
      style={[styles.container, { backgroundColor: theme.colors.background }, style]}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel ?? label ?? theme.labels.loadingIndicator}
      accessibilityLiveRegion="polite"
    >
      <ActivityIndicator
        {...hiddenFromAccessibility}
        size={size}
        color={theme.colors.primaryControl}
      />
      {label ? <SpinnerLabel label={label} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

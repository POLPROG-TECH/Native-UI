import type { StyleProp, TextStyle } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useTransition } from '../hooks/useTransition';
import { useTheme } from '../theme';

export interface FieldErrorProps {
  error: string;
  /** Lets another element refer to this text, e.g. `aria-errormessage` on web. */
  nativeID?: string;
  style?: StyleProp<TextStyle>;
  testID?: string;
}

/** Shared error message rendered below form fields (Input, TextArea, Select). */
export function FieldError({ error, nativeID, style, testID }: FieldErrorProps) {
  const theme = useTheme();
  const arrivalStyle = useArrival();

  return (
    <Animated.Text
      nativeID={nativeID}
      testID={testID}
      style={[
        theme.typography.caption,
        { color: theme.colors.errorText, marginTop: theme.components.fieldError.marginTop },
        style,
        arrivalStyle,
      ]}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
    >
      {error}
    </Animated.Text>
  );
}

/** Comes out from under the field, so the eye finds what has changed. */
function useArrival() {
  const { duration, components } = useTheme();
  const { enterShift } = components.fieldError;
  const progress = useTransition(1, { durationMs: duration.normal, from: 0 });

  return useAnimatedStyle(
    () => ({
      opacity: progress.get(),
      transform: [{ translateY: -enterShift * (1 - progress.get()) }],
    }),
    [progress, enterShift],
  );
}

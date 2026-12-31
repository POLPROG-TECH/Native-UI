import { Text, type StyleProp, type TextStyle } from 'react-native';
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

  return (
    <Text
      nativeID={nativeID}
      testID={testID}
      style={[
        theme.typography.caption,
        { color: theme.colors.errorText, marginTop: theme.components.fieldError.marginTop },
        style,
      ]}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
    >
      {error}
    </Text>
  );
}

import { Text, type StyleProp, type TextStyle } from 'react-native';
import { useTheme } from '../theme';

export interface FieldLabelProps {
  label: string;
  required?: boolean;
  /** Lets another element refer to this text, e.g. `aria-labelledby` on web. */
  nativeID?: string;
  style?: StyleProp<TextStyle>;
  testID?: string;
}

/** Shared uppercase label used above form fields (Input, TextArea, Select). */
export function FieldLabel({ label, required, nativeID, style, testID }: FieldLabelProps) {
  const theme = useTheme();
  const tokens = theme.components.fieldLabel;

  return (
    <Text
      nativeID={nativeID}
      testID={testID}
      accessibilityLabel={required ? `${label}, ${theme.labels.required}` : undefined}
      style={[
        theme.typography.labelSmall,
        {
          color: theme.colors.textSecondary,
          marginBottom: tokens.marginBottom,
          textTransform: 'uppercase',
          letterSpacing: tokens.letterSpacing,
        },
        style,
      ]}
    >
      {label}
      {required && (
        <Text style={{ color: theme.colors.errorText }}>{theme.labels.requiredMarker}</Text>
      )}
    </Text>
  );
}

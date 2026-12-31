import { Text, type StyleProp, type TextStyle } from 'react-native';
import { useTheme } from '../theme';

export interface FieldHintProps {
  hint: string;
  /** Lets the control refer to this text, e.g. `aria-describedby` on web. */
  nativeID?: string;
  style?: StyleProp<TextStyle>;
  testID?: string;
}

/**
 * Help text below a form control. `Input`, `TextArea`, `Select` and the other
 * fields render it from their `hint` prop; use it directly in a custom layout.
 *
 * @example
 * ```tsx
 * <FieldHint hint="At least 12 characters" />
 * ```
 */
export function FieldHint({ hint, nativeID, style, testID }: FieldHintProps) {
  const theme = useTheme();

  return (
    <Text
      nativeID={nativeID}
      testID={testID}
      style={[
        theme.typography.caption,
        { color: theme.colors.textSecondary, marginTop: theme.components.fieldHint.marginTop },
        style,
      ]}
    >
      {hint}
    </Text>
  );
}

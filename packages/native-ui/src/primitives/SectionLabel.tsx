import {
  Text,
  View,
  StyleSheet,
  type ViewStyle,
  type TextStyle,
  type StyleProp,
} from 'react-native';
import { useTheme } from '../theme';
import { HEADING_LEVEL, headingProps } from '../utils/headingProps';
import { nativeTextTransform, TEXT_TRANSFORM, type TextTransform } from './textTransform';

export interface SectionLabelProps {
  /** Label text. By default rendered uppercased via `textTransform`. */
  children: string;
  /**
   * Override the default uppercase transform.
   * @default 'uppercase'
   */
  transform?: TextTransform;
  /** Override the color; defaults to `theme.colors.textTertiary`. */
  color?: string;
  /** Wrapper style. */
  style?: StyleProp<ViewStyle>;
  /** Text style override. */
  textStyle?: StyleProp<TextStyle>;
  /** Test ID forwarded to the wrapper. */
  testID?: string;
}

/**
 * Small uppercase label used above grouped list items (e.g. "ACCOUNT",
 * "NOTIFICATIONS" on a settings screen). Uses the `overline` typography
 * variant by default, which is tighter and tracks wider than `labelSmall`.
 *
 * Pair with `ListSection` (`<SectionLabel>Account</SectionLabel>` above the
 * section) for an iOS-style grouped settings layout. Spacing comes from
 * `theme.components.sectionLabel`.
 */
export function SectionLabel(props: SectionLabelProps) {
  const { transform = TEXT_TRANSFORM.uppercase, color } = props;
  const theme = useTheme();
  const tokens = theme.components.sectionLabel;
  const spacing: ViewStyle = {
    paddingHorizontal: tokens.paddingHorizontal,
    marginTop: tokens.marginTop,
    marginBottom: tokens.marginBottom,
  };
  const textAppearance: TextStyle = {
    color: color ?? theme.colors.textTertiary,
    textTransform: nativeTextTransform(transform),
  };

  return (
    <View style={[styles.container, spacing, props.style]} testID={props.testID}>
      {/* The role sits on the text: a plain View is not a screen reader element on iOS. */}
      <Text
        {...headingProps(HEADING_LEVEL.section)}
        style={[theme.typography.overline, textAppearance, props.textStyle]}
      >
        {props.children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
});

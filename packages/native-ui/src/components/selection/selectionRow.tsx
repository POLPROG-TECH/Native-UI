import {
  StyleSheet,
  Text,
  type PressableStateCallbackType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useFocusRing, type FocusRingResult } from '../../hooks/useFocusRing';
import { useTheme } from '../../theme';
import type { ChoiceRole } from './choiceRole';

interface SelectionRow {
  focusProps: FocusRingResult['focusProps'];
  rowStyle: (state: PressableStateCallbackType) => StyleProp<ViewStyle>;
}

export function useSelectionRow(
  role: ChoiceRole,
  disabled: boolean,
  style: StyleProp<ViewStyle>,
): SelectionRow {
  const { components, opacity } = useTheme();
  const { focusProps, focusRingStyle } = useFocusRing();
  const { gap, minHeight } = components[role];

  return {
    focusProps,
    rowStyle: ({ pressed }) => [
      styles.row,
      { gap, minHeight },
      pressed && { opacity: opacity.pressed },
      disabled && { opacity: opacity.disabled },
      style,
      focusRingStyle,
    ],
  };
}

export function SelectionLabel({ label }: { label: string }) {
  const theme = useTheme();

  return (
    <Text style={[theme.typography.body, styles.label, { color: theme.colors.textPrimary }]}>
      {label}
    </Text>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    flex: 1,
  },
});

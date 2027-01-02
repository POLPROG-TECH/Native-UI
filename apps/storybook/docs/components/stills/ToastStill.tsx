import { StyleSheet, View } from 'react-native';
import { Text, useTheme } from '@polprog/native-ui';

interface ToastStillProps {
  message: string;
  action: string;
}

/**
 * A still toast made of its own tokens: the live ones share one stack for the whole
 * page, so several previews would show the same messages.
 */
export function ToastStill({ message, action }: ToastStillProps) {
  const { colors, components, elevation } = useTheme();
  const { toast } = components;

  return (
    <View
      style={[
        styles.row,
        elevation.lg,
        {
          backgroundColor: colors.inverseSurface,
          borderRadius: toast.radius,
          paddingHorizontal: toast.paddingHorizontal,
          paddingVertical: toast.paddingVertical,
          gap: toast.gap,
        },
      ]}
    >
      <Text variant="labelSmall" color="onInverseSurface" style={styles.message}>
        {message}
      </Text>
      <Text variant="labelSmall" color="inversePrimaryText">
        {action}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  message: { flex: 1 },
});

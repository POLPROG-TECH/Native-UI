import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { HStack, Text, useTheme } from '@polprog/native-ui';

interface DialogStillProps {
  title: string;
  children: ReactNode;
  footer: ReactNode;
}

/**
 * The live dialog opens above the whole page, so its miniature is drawn from the same
 * tokens instead.
 */
export function DialogStill({ title, children, footer }: DialogStillProps) {
  const { colors, components, elevation } = useTheme();
  const { modal } = components;

  return (
    <View style={[styles.backdrop, { backgroundColor: colors.overlay }]}>
      <View
        style={[
          styles.dialog,
          elevation.xl,
          {
            backgroundColor: modal.backgroundColor ?? colors.surface,
            borderRadius: modal.radius,
          },
        ]}
      >
        <Text variant="label">{title}</Text>
        {children}
        <HStack justify="flex-end" style={{ gap: modal.footerGap }}>
          {footer}
        </HStack>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { ...StyleSheet.absoluteFill, justifyContent: 'center', padding: 16 },
  dialog: { gap: 8, padding: 16 },
});

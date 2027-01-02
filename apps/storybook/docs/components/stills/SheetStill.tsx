import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@polprog/native-ui';

/** The live sheet opens above the whole page, so its miniature is drawn from the same tokens. */
export function SheetStill({ children }: { children: ReactNode }) {
  const { borderRadius, colors, components } = useTheme();
  const { bottomSheet } = components;

  return (
    <View style={[styles.backdrop, { backgroundColor: colors.overlay }]}>
      <View
        style={{
          paddingBottom: bottomSheet.minBottomPadding,
          borderTopLeftRadius: bottomSheet.radius,
          borderTopRightRadius: bottomSheet.radius,
          backgroundColor: bottomSheet.backgroundColor ?? colors.surface,
        }}
      >
        <View
          style={[
            styles.handle,
            {
              width: bottomSheet.handleWidth,
              height: bottomSheet.handleHeight,
              marginVertical: bottomSheet.handlePaddingVertical,
              borderRadius: borderRadius.full,
              backgroundColor: colors.border,
            },
          ]}
        />
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { ...StyleSheet.absoluteFill, justifyContent: 'flex-end' },
  handle: { alignSelf: 'center' },
});

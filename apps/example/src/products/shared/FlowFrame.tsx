import { HeaderBar, ScreenContainer, useTheme, type HeaderBarProps } from '@polprog/native-ui';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, StyleSheet, View } from 'react-native';
import { useAndroidBack } from './useAndroidBack';

export interface FlowFrameProps extends Pick<HeaderBarProps, 'title' | 'renderTitle' | 'right'> {
  onBack: () => void;
  footer?: ReactNode;
  children: ReactNode;
}

/** Fills the phone. The keyboard takes its room from the content, and the footer stays above it. */
export function FlowFrame({ onBack, footer, children, ...header }: FlowFrameProps) {
  const { spacing } = useTheme();

  useAndroidBack(onBack);

  return (
    <ScreenContainer edges={['top', 'bottom']} padded={false} testID="product">
      <HeaderBar
        {...header}
        onBack={onBack}
        backTestID="product-back"
        style={{ paddingHorizontal: spacing.lg }}
      />
      <KeyboardAvoidingView behavior="padding" style={styles.content}>
        <View style={styles.content}>{children}</View>
        {footer ? <View style={{ padding: spacing.lg }}>{footer}</View> : null}
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
});

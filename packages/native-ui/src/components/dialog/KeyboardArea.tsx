import type { ReactNode } from 'react';
import { KeyboardAvoidingView, type StyleProp, type ViewStyle } from 'react-native';

export interface KeyboardAreaProps {
  enabled?: boolean;
  /** `paddingBottom` belongs to the keyboard here, so put your own padding on a child. */
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}

/**
 * Android needs the padding as well: with edge-to-edge (targetSdk 35+) the
 * window of a `Modal` keeps its height under the keyboard.
 */
export function KeyboardArea({ enabled = true, style, children }: KeyboardAreaProps) {
  return (
    <KeyboardAvoidingView
      behavior={enabled ? 'padding' : undefined}
      enabled={enabled}
      style={style}
    >
      {children}
    </KeyboardAvoidingView>
  );
}

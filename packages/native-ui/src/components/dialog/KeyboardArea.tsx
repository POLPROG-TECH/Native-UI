import type { ReactNode } from 'react';
import { KeyboardAvoidingView, type StyleProp, type ViewStyle } from 'react-native';
import { useDialogOpen } from './useDialogOpen';

export interface KeyboardAreaProps {
  enabled?: boolean;
  /** `paddingBottom` belongs to the keyboard here, so put your own padding on a child. */
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}

const TOUCHABLE: ViewStyle = { pointerEvents: 'auto' };
const UNTOUCHABLE: ViewStyle = { pointerEvents: 'none' };

/**
 * Android needs the padding as well: with edge-to-edge (targetSdk 35+) the
 * window of a `Modal` keeps its height under the keyboard.
 */
export function KeyboardArea(props: KeyboardAreaProps) {
  const { enabled = true, style, children } = props;
  const isOpen = useDialogOpen();

  return (
    <KeyboardAvoidingView
      behavior={enabled ? 'padding' : undefined}
      enabled={enabled}
      style={[isOpen ? TOUCHABLE : UNTOUCHABLE, style]}
    >
      {children}
    </KeyboardAvoidingView>
  );
}

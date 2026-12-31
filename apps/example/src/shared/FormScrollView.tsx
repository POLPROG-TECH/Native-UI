import { KeyboardAvoidingView, ScrollView, type ScrollViewProps } from 'react-native';
import { isAndroid } from './platform';

/**
 * iOS adjusts the scroll insets on its own. On Android with edge-to-edge the
 * window keeps its height, so the view has to make room for the keyboard.
 */
export function FormScrollView(props: ScrollViewProps) {
  return (
    <KeyboardAvoidingView behavior="padding" enabled={isAndroid} style={{ flex: 1 }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        {...props}
      />
    </KeyboardAvoidingView>
  );
}

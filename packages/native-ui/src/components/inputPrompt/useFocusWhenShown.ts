import { useCallback, useRef, type ComponentRef, type RefObject } from 'react';
import type { TextInput } from 'react-native';
import { useTimer } from '../../hooks/useTimer';
import { isWeb } from '../../utils/platform';

type TextInputRef = ComponentRef<typeof TextInput>;

/** Android ignores a request for the keyboard until the window of the dialog has the focus. */
const WINDOW_FOCUS_DELAY_MS = 200;

/**
 * Android focuses the first field of a new window but leaves the keyboard
 * closed, with `autoFocus` too. The field has to lose the focus before
 * `focus()` has any effect.
 */
export function useFocusWhenShown(): {
  inputRef: RefObject<TextInputRef | null>;
  handleShow: () => void;
} {
  const inputRef = useRef<TextInputRef>(null);
  const { start } = useTimer();

  const handleShow = useCallback(() => {
    if (isWeb()) {
      return;
    }

    start(() => {
      inputRef.current?.blur();
      inputRef.current?.focus();
    }, WINDOW_FOCUS_DELAY_MS);
  }, [start]);

  return { inputRef, handleShow };
}

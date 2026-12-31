import { useEffect, useRef } from 'react';
import { Alert } from 'react-native';
import { useLatestRef } from '../../hooks/useLatestRef';
import { isIOS } from '../../utils/platform';
import type { InputPromptProps, PromptKeyboard } from './types';

export interface IOSAlertPromptOptions extends Pick<
  InputPromptProps,
  'visible' | 'title' | 'message' | 'onSubmit' | 'onCancel'
> {
  submitLabel: string;
  cancelLabel: string;
  keyboardType: PromptKeyboard;
}

/**
 * The callbacks are read from refs: a new one must not show a second prompt on
 * top of the open one.
 */
export function useIOSAlertPrompt(options: IOSAlertPromptOptions): void {
  const { visible, title, message, cancelLabel, submitLabel, keyboardType } = options;
  const onSubmitRef = useLatestRef(options.onSubmit);
  const onCancelRef = useLatestRef(options.onCancel);
  const wasVisibleRef = useRef(false);

  useEffect(() => {
    if (!isIOS()) {
      return;
    }

    const wasVisible = wasVisibleRef.current;
    wasVisibleRef.current = visible;

    if (!visible || wasVisible) {
      return;
    }

    Alert.prompt(
      title,
      message,
      [
        { text: cancelLabel, style: 'cancel', onPress: () => onCancelRef.current() },
        { text: submitLabel, onPress: (text?: string) => onSubmitRef.current(text ?? '') },
      ],
      'plain-text',
      '',
      keyboardType,
    );
  }, [visible, title, message, cancelLabel, submitLabel, keyboardType, onCancelRef, onSubmitRef]);
}

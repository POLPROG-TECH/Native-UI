import { useCallback } from 'react';
import { useLatestRef } from '../../hooks/useLatestRef';
import { cancelAndroidDialog, confirmAndroidDialog, type AndroidDialogDeps } from './androidDialog';
import { formatValue } from './datePickerUtils';
import type { PickerListeners } from './NativePicker';

export interface DatePickerHandlerDeps extends AndroidDialogDeps {
  disabled: boolean;
  onClear?: () => void;
}

export interface DatePickerHandlers {
  androidDialog: PickerListeners;
  compactPicker: PickerListeners;
  openedPicker: PickerListeners;
  open: () => void;
  clear: () => void;
}

/**
 * The Android dialog starts over whenever one of its listeners changes, so
 * these stay the same for the life of the field.
 */
function useAndroidDialog(deps: AndroidDialogDeps): PickerListeners {
  const depsRef = useLatestRef(deps);
  const onPick = useCallback(
    (date: Date) => confirmAndroidDialog(date, depsRef.current),
    [depsRef],
  );
  const onDismiss = useCallback(() => cancelAndroidDialog(depsRef.current), [depsRef]);

  return { onPick, onDismiss };
}

function useIOSPickers({ mode, picker, onChange }: DatePickerHandlerDeps) {
  const { close } = picker;

  const pick = useCallback((date: Date) => onChange(formatValue(date, mode)), [onChange, mode]);

  const pickAndClose = useCallback(
    (date: Date) => {
      pick(date);
      close();
    },
    [pick, close],
  );

  return {
    compactPicker: { onPick: pick },
    openedPicker: { onPick: pickAndClose, onDismiss: close },
  };
}

function useTriggerActions(deps: DatePickerHandlerDeps) {
  const { disabled, picker, flow, onChange, onClear } = deps;
  const { reset } = flow;
  const openPicker = picker.open;

  const open = useCallback(() => {
    /* A button that gets disabled under the finger still reports the press. */
    if (disabled) {
      return;
    }

    reset();
    openPicker();
  }, [disabled, reset, openPicker]);

  const clear = useCallback(() => {
    if (onClear) {
      onClear();

      return;
    }

    onChange('');
  }, [onChange, onClear]);

  return { open, clear };
}

export function useDatePickerHandlers(deps: DatePickerHandlerDeps): DatePickerHandlers {
  const androidDialog = useAndroidDialog(deps);
  const iosPickers = useIOSPickers(deps);
  const triggerActions = useTriggerActions(deps);

  return { androidDialog, ...iosPickers, ...triggerActions };
}

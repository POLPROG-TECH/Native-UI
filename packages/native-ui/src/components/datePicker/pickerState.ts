import { useCallback, useState } from 'react';

export interface PickerVisibility {
  isVisible: boolean;
  open: () => void;
  close: () => void;
}

export function usePickerVisibility(
  controlledOpen: boolean | undefined,
  onOpen?: () => void,
  onClose?: () => void,
): PickerVisibility {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const isVisible = isControlled ? controlledOpen : internalOpen;

  const open = useCallback(() => {
    if (!isControlled) {
      setInternalOpen(true);
    }

    onOpen?.();
  }, [isControlled, onOpen]);

  const close = useCallback(() => {
    if (!isControlled) {
      setInternalOpen(false);
    }

    onClose?.();
  }, [isControlled, onClose]);

  return { isVisible, open, close };
}

export interface DatetimeFlowState {
  pendingDate: Date | null;
  reset: () => void;
  advanceToTimeStep: (date: Date) => void;
}

/** Android has no combined dialog, so `datetime` asks for the day first and then for the time. */
export function useDatetimeFlow(): DatetimeFlowState {
  const [pendingDate, setPendingDate] = useState<Date | null>(null);
  const reset = useCallback(() => setPendingDate(null), []);

  return { pendingDate, reset, advanceToTimeStep: setPendingDate };
}

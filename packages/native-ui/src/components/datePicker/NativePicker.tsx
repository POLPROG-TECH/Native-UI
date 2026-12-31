import { useMemo } from 'react';
import { reportsEachOutcome, type NativePickerComponent } from './nativePickerModule';

export interface PickerListeners {
  onPick: (date: Date) => void;
  onDismiss?: () => void;
}

interface NativePickerProps extends PickerListeners, Record<string, unknown> {
  Picker: NativePickerComponent;
}

interface PickerEvent {
  type: string;
}

const PICKED_EVENT_TYPE = 'set';

function toListenerProps({ onPick, onDismiss }: PickerListeners): Record<string, unknown> {
  if (reportsEachOutcome()) {
    return { onValueChange: (_event: unknown, date: Date) => onPick(date), onDismiss };
  }

  return {
    onChange: (event: PickerEvent, date?: Date) => {
      if (event.type === PICKED_EVENT_TYPE && date) {
        onPick(date);

        return;
      }

      onDismiss?.();
    },
  };
}

/**
 * The Android dialog starts over from `value` whenever a listener changes, so
 * they stay the same as long as the callbacks do.
 */
export function NativePicker({ Picker, onPick, onDismiss, ...pickerProps }: NativePickerProps) {
  const listeners = useMemo(() => toListenerProps({ onPick, onDismiss }), [onPick, onDismiss]);

  return <Picker {...pickerProps} {...listeners} />;
}

import { DATE_PICKER_MODE, type DatePickerMode } from './types';
import { formatValue } from './datePickerUtils';
import type { DatetimeFlowState, PickerVisibility } from './pickerState';

export interface AndroidDialogDeps {
  mode: DatePickerMode;
  picker: PickerVisibility;
  flow: DatetimeFlowState;
  onChange: (value: string) => void;
}

function mergeDateAndTime(date: Date, time: Date): Date {
  const merged = new Date(date);

  merged.setHours(time.getHours(), time.getMinutes(), 0, 0);

  return merged;
}

export function confirmAndroidDialog(picked: Date, deps: AndroidDialogDeps): void {
  const { mode, picker, flow, onChange } = deps;

  if (mode !== DATE_PICKER_MODE.datetime) {
    onChange(formatValue(picked, mode));
    picker.close();

    return;
  }

  if (flow.pendingDate === null) {
    flow.advanceToTimeStep(picked);

    return;
  }

  onChange(formatValue(mergeDateAndTime(flow.pendingDate, picked), mode));
  picker.close();
  flow.reset();
}

export function cancelAndroidDialog({ picker, flow }: AndroidDialogDeps): void {
  picker.close();
  flow.reset();
}

import { parseValue } from './datePickerUtils';
import { DATE_PICKER_MODE } from './types';

export interface DateRangeBounds {
  startMax?: Date;
  endMin?: Date;
}

function parseDateSafe(str: string): Date | undefined {
  if (!str) {
    return undefined;
  }

  const date = parseValue(str, DATE_PICKER_MODE.date);

  return isNaN(date.getTime()) ? undefined : date;
}

function laterDate(a: Date | undefined, b: Date | undefined): Date | undefined {
  if (!a) {
    return b;
  }

  if (!b) {
    return a;
  }

  return a > b ? a : b;
}

function earlierDate(a: Date | undefined, b: Date | undefined): Date | undefined {
  if (!a) {
    return b;
  }

  if (!b) {
    return a;
  }

  return a < b ? a : b;
}

export function resolveRangeBounds(
  range: { start: string; end: string },
  minimumDate?: Date,
  maximumDate?: Date,
): DateRangeBounds {
  return {
    startMax: earlierDate(parseDateSafe(range.end), maximumDate),
    endMin: laterDate(parseDateSafe(range.start), minimumDate),
  };
}

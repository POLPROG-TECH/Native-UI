import { DATE_PICKER_MODE, type DatePickerMode } from './types';

function partOr(part: number | undefined, fallback: number): number {
  if (part === undefined || Number.isNaN(part) || part === 0) {
    return fallback;
  }

  return part;
}

/** On January 1, not today: on the day clocks move forward, 02:30 would turn into 03:30. */
function parseTime(str: string): Date {
  const [h, m] = str.split(':').map(Number);

  return new Date(new Date().getFullYear(), 0, 1, partOr(h, 0), partOr(m, 0));
}

/** `new Date(str)` would read the text as UTC midnight and shift the day west of Greenwich. */
function parseDate(str: string): Date {
  const parts = str.split('-').map(Number);
  const y = partOr(parts[0], new Date().getFullYear());
  const m = partOr(parts[1], 1) - 1;
  const d = partOr(parts[2], 1);

  return new Date(y, m, d);
}

function parseDateTime(str: string): Date {
  const tIndex = str.indexOf('T');

  if (tIndex === -1) {
    return new Date();
  }

  const dp = str.substring(0, tIndex).split('-').map(Number);
  const tp = str
    .substring(tIndex + 1)
    .split(':')
    .map(Number);

  if (dp.some(isNaN) || tp.some(isNaN)) {
    return new Date();
  }

  const y = partOr(dp[0], new Date().getFullYear());
  const mo = partOr(dp[1], 1) - 1;
  const d = partOr(dp[2], 1);

  return new Date(y, mo, d, partOr(tp[0], 0), partOr(tp[1], 0));
}

export function parseValue(str: string, mode: DatePickerMode): Date {
  if (!str) {
    return new Date();
  }

  if (mode === DATE_PICKER_MODE.time) {
    return parseTime(str);
  }

  if (mode === DATE_PICKER_MODE.datetime) {
    return parseDateTime(str);
  }

  return parseDate(str);
}

function padPart(part: number): string {
  return String(part).padStart(2, '0');
}

function writeDay(date: Date): string {
  return [date.getFullYear(), padPart(date.getMonth() + 1), padPart(date.getDate())].join('-');
}

function writeTime(date: Date): string {
  return `${padPart(date.getHours())}:${padPart(date.getMinutes())}`;
}

export function formatValue(date: Date, mode: DatePickerMode): string {
  if (mode === DATE_PICKER_MODE.time) {
    return writeTime(date);
  }

  const day = writeDay(date);

  return mode === DATE_PICKER_MODE.datetime ? `${day}T${writeTime(date)}` : day;
}

const DAY_FORMAT = {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
} as const satisfies Intl.DateTimeFormatOptions;

const TIME_FORMAT = {
  hour: '2-digit',
  minute: '2-digit',
} as const satisfies Intl.DateTimeFormatOptions;

export function formatDisplay(date: Date, locale: string, mode: DatePickerMode): string {
  try {
    if (mode === DATE_PICKER_MODE.time) {
      return date.toLocaleTimeString(locale, TIME_FORMAT);
    }

    if (mode === DATE_PICKER_MODE.datetime) {
      return date.toLocaleString(locale, { ...DAY_FORMAT, ...TIME_FORMAT });
    }

    return date.toLocaleDateString(locale, DAY_FORMAT);
  } catch {
    return formatValue(date, mode);
  }
}

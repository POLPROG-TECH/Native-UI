import { COUNTDOWN_FORMAT, type CountdownFormat, type CountdownUnits } from './types';

const MS_PER_SECOND = 1000;
const SECONDS_PER_HOUR = 3600;
const SECONDS_PER_MINUTE = 60;

export function toEpochMs(value: Date | number | string): number {
  if (value instanceof Date) {
    return value.getTime();
  }

  if (typeof value === 'number') {
    return value;
  }

  return new Date(value).getTime();
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export function formatCountdown(
  msRemaining: number,
  format: CountdownFormat,
  units: CountdownUnits,
): string {
  const total = Math.max(0, Math.floor(msRemaining / MS_PER_SECOND));
  const minutes = Math.floor((total % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE);
  const h = `${Math.floor(total / SECONDS_PER_HOUR)}${units.hours}`;
  const mm = `${pad(minutes)}${units.minutes}`;
  const ss = `${pad(total % SECONDS_PER_MINUTE)}${units.seconds}`;
  const minutesOnly = `${minutes}${units.minutes}`;

  switch (format) {
    case COUNTDOWN_FORMAT.hms:
      return `${h} ${mm} ${ss}`;
    case COUNTDOWN_FORMAT.hm:
      return `${h} ${mm}`;
    case COUNTDOWN_FORMAT.ms:
      return `${minutesOnly} ${ss}`;
    case COUNTDOWN_FORMAT.auto:
    default:
      return total >= SECONDS_PER_HOUR ? `${h} ${mm}` : `${minutesOnly} ${ss}`;
  }
}

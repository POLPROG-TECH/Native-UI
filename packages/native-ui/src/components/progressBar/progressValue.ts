const PERCENT = 100;

export function clampProgress(fraction: number): number {
  if (Number.isNaN(fraction)) {
    return 0;
  }

  return Math.min(Math.max(fraction, 0), 1);
}

export function progressPercent(fraction: number): number {
  return Math.round(fraction * PERCENT);
}

export function progressWidth(fraction: number): `${number}%` {
  return `${fraction * PERCENT}%`;
}

export function progressAccessibilityValue(fraction: number) {
  return { min: 0, max: PERCENT, now: progressPercent(fraction) };
}

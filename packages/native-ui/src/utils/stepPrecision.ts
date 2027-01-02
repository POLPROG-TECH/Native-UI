/** A longer fraction is floating point noise, not an offset someone chose. */
const MAX_BASE_DECIMALS = 10;

/** Largest argument `toFixed` accepts. */
const MAX_FIXED_DECIMALS = 100;

function decimalsOf(value: number): number {
  'worklet';

  const [mantissa = '', exponent = '0'] = String(value).split('e');
  const [, fraction = ''] = mantissa.split('.');

  return Math.max(0, fraction.length - Number(exponent));
}

/**
 * Keeps the decimals of the base as well, so an offset such as 0.5 with a step
 * of 1 is not rounded away.
 */
export function roundToStepPrecision(value: number, step: number, base = 0): number {
  'worklet';

  const baseDecimals = Math.min(decimalsOf(base), MAX_BASE_DECIMALS);
  const decimals = Math.max(decimalsOf(step), baseDecimals);

  return Number(value.toFixed(Math.min(decimals, MAX_FIXED_DECIMALS)));
}

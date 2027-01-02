import type { AccessibilityValue } from 'react-native';
import { roundToStepPrecision } from '../../utils/stepPrecision';

/** `step` 0 means continuous. */
export interface SliderRange {
  min: number;
  max: number;
  step: number;
}

export const SLIDER_DIRECTION = { up: 1, down: -1 } as const;

export type SliderDirection = (typeof SLIDER_DIRECTION)[keyof typeof SLIDER_DIRECTION];

function clamp(value: number, min: number, max: number): number {
  'worklet';

  return Math.min(Math.max(value, min), max);
}

export function snapToStep(value: number, range: SliderRange): number {
  'worklet';

  const clamped = clamp(value, range.min, range.max);

  if (range.step <= 0) {
    return clamped;
  }

  const steps = Math.round((clamped - range.min) / range.step);
  const snapped = roundToStepPrecision(range.min + steps * range.step, range.step, range.min);

  return clamp(snapped, range.min, range.max);
}

export function fractionOf(value: number, range: SliderRange): number {
  'worklet';

  const span = range.max - range.min;

  if (span <= 0) {
    return 0;
  }

  return clamp((value - range.min) / span, 0, 1);
}

export function valueAtFraction(fraction: number, range: SliderRange): number {
  'worklet';

  return snapToStep(range.min + clamp(fraction, 0, 1) * (range.max - range.min), range);
}

export interface NudgeContext {
  value: number;
  range: SliderRange;
  continuousStepRatio: number;
}

export function nudgeValue(direction: SliderDirection, context: NudgeContext): number {
  const { value, range, continuousStepRatio } = context;
  const delta = range.step > 0 ? range.step : (range.max - range.min) * continuousStepRatio;

  return snapToStep(value + direction * delta, range);
}

const READABLE_STEPS = 100;

/** Without steps a finger leaves a value like 18.574637: a hundredth of the range is enough to read. */
export function readableValue(value: number, { min, max, step }: SliderRange): string {
  if (step > 0 || max <= min) {
    return String(value);
  }

  const decimals = Math.max(0, Math.ceil(Math.log10(READABLE_STEPS / (max - min))));

  return String(Number(value.toFixed(decimals)));
}

/**
 * Android reads `min`, `max` and `now` as integers, so they are only sent for
 * whole-number ranges.
 */
export function sliderAccessibilityValue(
  value: number,
  range: SliderRange,
  formatValue: (value: number) => string,
): AccessibilityValue {
  const text = formatValue(value);
  const wholeNumbers = [range.min, range.max, value].every(Number.isInteger);

  return wholeNumbers ? { min: range.min, max: range.max, now: value, text } : { text };
}

export function sliderWebValue(
  value: number,
  range: SliderRange,
  formatValue: (value: number) => string,
): AccessibilityValue {
  return { min: range.min, max: range.max, now: value, text: formatValue(value) };
}

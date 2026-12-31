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
  return Math.min(Math.max(value, min), max);
}

export function snapToStep(value: number, range: SliderRange): number {
  const clamped = clamp(value, range.min, range.max);

  if (range.step <= 0) {
    return clamped;
  }

  const steps = Math.round((clamped - range.min) / range.step);
  const snapped = roundToStepPrecision(range.min + steps * range.step, range.step, range.min);

  return clamp(snapped, range.min, range.max);
}

export function fractionOf(value: number, range: SliderRange): number {
  const span = range.max - range.min;

  if (span <= 0) {
    return 0;
  }

  return clamp((value - range.min) / span, 0, 1);
}

export function valueAtFraction(fraction: number, range: SliderRange): number {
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

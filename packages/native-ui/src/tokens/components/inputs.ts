import type { ComponentTokenContext } from './merge';
import { TRACK_LOOK, type TrackLook } from './track';
import { motionClock } from '../motion';
import type { TypographyVariant } from '../typography';
import type { Elevation } from '../spacing';

const MIN_TOUCH_TARGET = 44;

export interface SliderTokens {
  track: TrackLook;
  trackHeight: number;
  thumbSize: number;
  thumbBorderWidth: number;
  thumbElevation: Elevation;
  minHeight: number;
  /**
   * Share of the range one accessibility increment or decrement moves the
   * value when `step` is 0 (a continuous slider).
   */
  continuousStepRatio: number;
  /** Fill of the selected range. @default colors.primary */
  fillColor: string | undefined;
  /** Size of the thumb while a finger holds it. */
  heldThumbScale: number;
  holdDurationMs: number;
  /** How much thicker the track gets while a finger holds the thumb. */
  heldTrackScale: number;
  /** How far the slider stretches at most when the finger goes past its end; `0` keeps it stiff. */
  overdragLimit: number;
  /** How long the thumb takes to reach a new value or the next step. */
  moveDurationMs: number;
  /** Space between the thumb and the value above it, see `showValue`. */
  valueOffset: number;
}

export interface StepperTokens {
  buttonSize: number;
  iconSize: number;
  radius: number;
  borderWidth: number;
  /** Width reserved for the value so the buttons do not move as it changes. */
  valueMinWidth: number;
  valuePaddingHorizontal: number;
  valueVariant: TypographyVariant;
  /** How far the new value rolls. */
  valueShift: number;
  valueDurationMs: number;
}

export interface PinInputTokens {
  cellWidth: number;
  cellHeight: number;
  cellRadius: number;
  cellBorderWidth: number;
  /** Border of the cell that receives the next digit. */
  activeBorderWidth: number;
  gap: number;
  secureDotSize: number;
  digitVariant: TypographyVariant;
  /** Digits collected when `length` is not passed. */
  defaultLength: number;
  /** How far the cells swing to the side when the code turns out to be wrong. */
  shakeDistance: number;
  shakeDurationMs: number;
  /** How long a typed digit takes to pop up and the ring to close around the next cell. */
  digitDurationMs: number;
  caretWidth: number;
  caretHeight: number;
  /** Half of one blink. */
  caretBlinkMs: number;
}

export interface ValueInputTokens {
  slider: SliderTokens;
  stepper: StepperTokens;
  pinInput: PinInputTokens;
}

export function buildValueInputTokens({
  spacing,
  borderRadius,
  motion,
}: ComponentTokenContext): ValueInputTokens {
  const time = motionClock(motion);

  return {
    slider: {
      track: TRACK_LOOK.strong,
      trackHeight: spacing.xs,
      thumbSize: spacing.lg,
      thumbBorderWidth: 1,
      thumbElevation: 'sm',
      minHeight: MIN_TOUCH_TARGET,
      continuousStepRatio: 0.1,
      fillColor: undefined,
      heldThumbScale: 1.15,
      holdDurationMs: time(200),
      heldTrackScale: 1.5,
      overdragLimit: spacing.smPlus,
      moveDurationMs: time(180),
      valueOffset: spacing.sm,
    },
    stepper: {
      buttonSize: MIN_TOUCH_TARGET,
      iconSize: spacing.md,
      radius: borderRadius.md,
      borderWidth: 1,
      valueMinWidth: 48,
      valuePaddingHorizontal: spacing.sm,
      valueVariant: 'bodyMedium',
      valueShift: spacing.sm,
      valueDurationMs: time(240),
    },
    pinInput: {
      cellWidth: MIN_TOUCH_TARGET,
      cellHeight: 52,
      cellRadius: borderRadius.sm,
      cellBorderWidth: 1,
      activeBorderWidth: 2,
      gap: spacing.sm,
      secureDotSize: spacing.smPlus,
      digitVariant: 'h3',
      defaultLength: 6,
      shakeDistance: 6,
      shakeDurationMs: time(350),
      digitDurationMs: time(240),
      caretWidth: 2,
      caretHeight: 22,
      caretBlinkMs: 500,
    },
  };
}

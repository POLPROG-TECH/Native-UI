import {
  MOTION_KIND,
  MOTION_PRESET,
  MOTION_PRESETS,
  type MotionKind,
  type MotionPreset,
  type MotionTokens,
  type Theme,
} from '@polprog/native-ui';

export interface MotionSettings extends MotionTokens {
  /** Where the other settings start from. */
  preset: MotionPreset;
}

export const MOTION_KINDS: ReadonlyArray<MotionKind> = Object.values(MOTION_KIND);

export const SPEED_RANGE = { min: 0.5, max: 2, step: 0.05 };

export const BOUNCE_RANGE = { min: 0, max: 0.8, step: 0.02 };

/** Only for looking: it never gets into the code. */
export const PLAYBACK = { real: 'real', slow: 'slow', slowest: 'slowest' } as const;

export type Playback = (typeof PLAYBACK)[keyof typeof PLAYBACK];

export const PLAYBACK_RATE: Record<Playback, number> = { real: 1, slow: 0.25, slowest: 0.1 };

export function settingsOfPreset(preset: MotionPreset): MotionSettings {
  return { preset, ...MOTION_PRESETS[preset] };
}

export const DEFAULT_MOTION = settingsOfPreset(MOTION_PRESET.balanced);

export function playbackMotion(
  { speed, bounce }: MotionSettings,
  playback: Playback,
): MotionTokens {
  return { speed: speed * PLAYBACK_RATE[playback], bounce };
}

/** How long a typical move of every kind takes in the theme on screen. */
export function moveTimesOf({ components }: Theme): Record<MotionKind, number> {
  return {
    touch: components.slider.moveDurationMs,
    slide: components.segmentedControl.slideDurationMs,
    surface: components.toast.enterDurationMs,
    pop: components.checkbox.markDurationMs,
    grow: components.accordion.expandDurationMs,
  };
}

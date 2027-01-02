import { devWarn } from '../utils/devWarn';

/** What moves. Every kind has a bounce of its own. */
export const MOTION_KIND = {
  /** Answers a finger: a pressed button, a panel that was let go. */
  touch: 'touch',
  /** Goes from one place to another: the mark of a row, the cards of a stack. */
  slide: 'slide',
  /** Comes in over the screen: a sheet, a dialog, a toast. */
  surface: 'surface',
  /** Small and short: a check mark, a dot, an icon, a tooltip. */
  pop: 'pop',
  /** Changes its size: a section that opens, a bar that fills. */
  grow: 'grow',
} as const;

export type MotionKind = (typeof MOTION_KIND)[keyof typeof MOTION_KIND];

export interface MotionTokens {
  /** Divides the time of every move, so 2 is twice as fast. */
  speed: number;
  /** How far a move swings past its end: 0 lands softly, 0.5 bounces a lot. */
  bounce: Readonly<Record<MotionKind, number>>;
}

export const MOTION_PRESET = {
  /** No move swings past its end. */
  calm: 'calm',
  /** Small elements bounce a little, large ones hardly. */
  balanced: 'balanced',
  /** Everything bounces. */
  lively: 'lively',
} as const;

export type MotionPreset = (typeof MOTION_PRESET)[keyof typeof MOTION_PRESET];

export interface MotionConfig {
  /** The character the other two settings start from. Defaults to the motion of the theme variant. */
  preset?: MotionPreset;
  /** Divides the default time of every move, so 2 is twice as fast. Defaults to the speed of the preset. */
  speed?: number;
  /** 0 lands softly, 0.5 bounces a lot. One number stands for every kind of move. */
  bounce?: number | Partial<Record<MotionKind, number>>;
}

export const MOTION_PRESETS: Readonly<Record<MotionPreset, MotionTokens>> = {
  calm: { speed: 1, bounce: { touch: 0, slide: 0, surface: 0, pop: 0, grow: 0 } },
  balanced: { speed: 1, bounce: { touch: 0.3, slide: 0.2, surface: 0.16, pop: 0.4, grow: 0 } },
  lively: { speed: 1, bounce: { touch: 0.5, slide: 0.36, surface: 0.3, pop: 0.55, grow: 0.12 } },
};

export const defaultMotion = MOTION_PRESETS.balanced;

/** For the marks that slide between the items of a row. */
export const SLIDE_DURATION_MS = 280;

/** At 1 a spring would swing forever. */
const MAX_BOUNCE = 0.9;

function everyKind(bounce: number): Record<MotionKind, number> {
  return { touch: bounce, slide: bounce, surface: bounce, pop: bounce, grow: bounce };
}

function resolvePreset(name: MotionPreset, fallback: MotionTokens): MotionTokens {
  const presets: Partial<Record<string, MotionTokens>> = MOTION_PRESETS;
  const preset = presets[name];

  if (!preset) {
    devWarn(`Unknown motion preset "${name}" - keeping the motion of the theme.`);
  }

  return preset ?? fallback;
}

function resolveSpeed(speed: number, fallback: number): number {
  if (speed > 0) {
    return speed;
  }

  devWarn(
    `motion.speed has to be greater than 0, got ${speed}. Use reduceAnimations to stop motion.`,
  );

  return fallback;
}

/** @param base The motion of the theme variant. */
export function resolveMotion(
  config: MotionPreset | MotionConfig | undefined,
  base: MotionTokens = defaultMotion,
): MotionTokens {
  if (config === undefined) {
    return base;
  }

  const { preset, speed, bounce } = typeof config === 'string' ? { preset: config } : config;
  const start = preset === undefined ? base : resolvePreset(preset, base);

  return {
    speed: speed === undefined ? start.speed : resolveSpeed(speed, start.speed),
    bounce: { ...start.bounce, ...(typeof bounce === 'number' ? everyKind(bounce) : bounce) },
  };
}

/** The time a move takes at the speed of the theme. */
export function motionClock({ speed }: MotionTokens = defaultMotion): (ms: number) => number {
  return (ms) => Math.round(ms / speed);
}

export interface SpringShape {
  mass: number;
  stiffness: number;
  damping: number;
}

const FULL_TURN = 2 * Math.PI;
const MS_PER_SECOND = 1000;

/**
 * A spring described by what the eye sees. After `durationMs` it stands where it
 * should, up to the bounce, whatever way it has to go.
 */
export function springOf(durationMs: number, bounce: number): SpringShape {
  'worklet';

  const frequency = FULL_TURN / (durationMs / MS_PER_SECOND);
  const dampingRatio = 1 - Math.min(Math.max(bounce, 0), MAX_BOUNCE);

  return { mass: 1, stiffness: frequency ** 2, damping: 2 * dampingRatio * frequency };
}

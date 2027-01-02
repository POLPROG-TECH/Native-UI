import { borderWidth } from '../spacing';
import type { ComponentTokenContext } from './merge';
import { motionClock } from '../motion';

export interface DividerTokens {
  /** Line thickness; also used by the hairlines between grouped list rows. */
  thickness: number;
}

export interface SectionLabelTokens {
  paddingHorizontal: number;
  marginTop: number;
  marginBottom: number;
}

export interface MarqueeTextTokens {
  /** Scroll speed in points per second. */
  speed: number;
  /** Pause at the start and end of each scroll cycle. */
  pauseDurationMs: number;
  /** Gap between the end of the text and the restart position. */
  gap: number;
  /** Overflow (points) below which the text stays static. */
  overflowTolerance: number;
}

export interface PaginationDotsTokens {
  dotWidth: number;
  /** Width of the elongated active dot. */
  activeWidth: number;
  /** Dot height; inactive dots are fully rounded at half of it. */
  height: number;
  gap: number;
  /** Width transition when the active dot changes. */
  durationMs: number;
}

/** Where the pieces come from. */
export const CONFETTI_ORIGIN = {
  /** Two cannons shoot them up from the bottom corners. */
  cannons: 'cannons',
  /** They rain from above the top edge. */
  top: 'top',
} as const;

export type ConfettiOrigin = (typeof CONFETTI_ORIGIN)[keyof typeof CONFETTI_ORIGIN];

/** From the time when the pieces only fell. Kept so that overrides of them still compile. */
export interface RetiredConfettiTokens {
  /** @deprecated Has no effect. Use `origin`. */
  spawnOffset?: number;
  /** @deprecated Has no effect. Use `origin`. */
  spawnSpread?: number;
  /** @deprecated Has no effect. */
  exitOffset?: number;
  /** @deprecated Has no effect. Use `swayDistance`. */
  driftRatio?: number;
  /** @deprecated Has no effect. Use `fallSpeed`. */
  fallDurationMs?: number;
  /** @deprecated Has no effect. */
  fallDurationJitterMs?: number;
  /** @deprecated Has no effect. Use `maxTurnsPerSecond`. */
  spinDurationMs?: number;
  /** @deprecated Has no effect. Use `maxTurnsPerSecond`. */
  minSpinDeg?: number;
  /** @deprecated Has no effect. Use `maxTurnsPerSecond`. */
  spinJitterDeg?: number;
  /** @deprecated Has no effect. Use `fadeDurationMs`. */
  fadeDelayMs?: number;
}

export interface ConfettiTokens extends RetiredConfettiTokens {
  /** Palette used when no `colors` prop is given; pieces pick it round-robin. */
  colors: ReadonlyArray<string>;
  particleCount: number;
  /** How long the overlay stays mounted before auto-hiding. */
  durationMs: number;
  /** Smallest piece edge; each piece adds a random share of `pieceSizeRange`. */
  pieceMinSize: number;
  pieceSizeRange: number;
  /** Height of rectangular pieces relative to their width. */
  rectHeightRatio: number;
  rectRadius: number;
  /** Every n-th piece is a circle instead of a rectangle. */
  circleEvery: number;
  origin: ConfettiOrigin;
  /** Range of the launch speed, in heights of the window per second. */
  minLaunchSpeed: number;
  maxLaunchSpeed: number;
  /** How quickly the air slows a piece down. At 0 it would fly on forever. */
  airDrag: number;
  /** The even speed a piece ends up falling with, in heights of the window per second. */
  fallSpeed: number;
  /** How far a falling piece swings to each side. */
  swayDistance: number;
  /** Most turns a piece makes in one second. */
  maxTurnsPerSecond: number;
  /** Upper bound of the random start delay of each piece. */
  maxDelayMs: number;
  /** The pieces fade during this last part of the burst. */
  fadeDurationMs: number;
  zIndex: number;
}

export interface ErrorBoundaryTokens {
  /** Size of the icon above the message in the default fallback. */
  iconSize: number;
}

export interface DisplayTokens {
  divider: DividerTokens;
  sectionLabel: SectionLabelTokens;
  marqueeText: MarqueeTextTokens;
  paginationDots: PaginationDotsTokens;
  confetti: ConfettiTokens;
  errorBoundary: ErrorBoundaryTokens;
}

const DEFAULT_CONFETTI_COLORS: ReadonlyArray<string> = [
  '#FF6B6B',
  '#FECA57',
  '#4DA6FF',
  '#34D399',
  '#C084FC',
  '#FF9F43',
  '#F472B6',
  '#2DD4BF',
];

export function buildDisplayTokens({ spacing, motion }: ComponentTokenContext): DisplayTokens {
  const time = motionClock(motion);

  return {
    divider: {
      thickness: borderWidth.hairline,
    },
    sectionLabel: {
      paddingHorizontal: spacing.md,
      marginTop: spacing.lg,
      marginBottom: spacing.xs,
    },
    marqueeText: {
      speed: 30,
      pauseDurationMs: 2000,
      gap: spacing['2xl'],
      overflowTolerance: 2,
    },
    paginationDots: {
      dotWidth: 5,
      activeWidth: spacing.md,
      height: 5,
      gap: 6,
      durationMs: time(300),
    },
    confetti: {
      colors: DEFAULT_CONFETTI_COLORS,
      particleCount: 70,
      durationMs: 3200,
      pieceMinSize: 6,
      pieceSizeRange: spacing.sm,
      rectHeightRatio: 1.5,
      rectRadius: 2,
      circleEvery: 3,
      origin: CONFETTI_ORIGIN.cannons,
      minLaunchSpeed: 1.4,
      maxLaunchSpeed: 3.1,
      airDrag: 2.4,
      fallSpeed: 0.42,
      swayDistance: spacing.md,
      maxTurnsPerSecond: 1.6,
      maxDelayMs: 220,
      fadeDurationMs: 600,
      zIndex: 999,
    },
    errorBoundary: {
      iconSize: 48,
    },
  };
}

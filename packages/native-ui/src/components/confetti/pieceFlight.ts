import { CONFETTI_ORIGIN, type ConfettiTokens } from '../../tokens/components/display';

const FULL_TURN_DEG = 360;
const FULL_WAVE = 2 * Math.PI;

/** Pieces that all fall equally fast would look like a curtain. */
const FALL_SPREAD = 0.2;

export interface FlightArea {
  width: number;
  height: number;
}

/** Everything random about a piece. The rest of its way follows from physics. */
export interface PieceFlight {
  size: number;
  startX: number;
  startY: number;
  /** Points per second. */
  speedX: number;
  speedY: number;
  fallSpeed: number;
  airDrag: number;
  sway: number;
  swayPhase: number;
  startAngleDeg: number;
  /** Degrees per second, around the axis to the viewer and around the one across the piece. */
  spinDeg: number;
  flipDeg: number;
  delayMs: number;
}

export interface PiecePose {
  x: number;
  y: number;
  rotateDeg: number;
  flipDeg: number;
}

function between(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

type Launch = Pick<PieceFlight, 'startX' | 'startY' | 'speedX' | 'speedY'>;

function launchFromCannon(index: number, area: FlightArea, tokens: ConfettiTokens): Launch {
  const isLeft = index % 2 === 0;
  const reach = between(0, area.width);

  return {
    startX: isLeft ? 0 : area.width,
    startY: area.height,
    /* With the drag of the air a piece comes as far as its speed divided by the drag. */
    speedX: (isLeft ? reach : -reach) * tokens.airDrag,
    speedY: -between(tokens.minLaunchSpeed, tokens.maxLaunchSpeed) * area.height,
  };
}

function launchFromTop(area: FlightArea): Launch {
  return {
    startX: between(0, area.width),
    startY: -between(0, area.height / 2),
    speedX: 0,
    speedY: 0,
  };
}

export function planFlight(index: number, area: FlightArea, tokens: ConfettiTokens): PieceFlight {
  const topSpin = tokens.maxTurnsPerSecond * FULL_TURN_DEG;
  const launch =
    tokens.origin === CONFETTI_ORIGIN.top
      ? launchFromTop(area)
      : launchFromCannon(index, area, tokens);

  return {
    ...launch,
    size: tokens.pieceMinSize + between(0, tokens.pieceSizeRange),
    fallSpeed: tokens.fallSpeed * area.height * between(1 - FALL_SPREAD, 1 + FALL_SPREAD),
    airDrag: tokens.airDrag,
    sway: between(0, tokens.swayDistance),
    swayPhase: between(0, FULL_WAVE),
    startAngleDeg: between(0, FULL_TURN_DEG),
    spinDeg: between(-topSpin, topSpin) / 2,
    flipDeg: between(topSpin / 2, topSpin),
    delayMs: between(0, tokens.maxDelayMs),
  };
}

/**
 * Where a piece is after `seconds`: thrown by the launch, slowed down by the air
 * and then falling at an even speed while it swings from side to side.
 */
export function poseAt(flight: PieceFlight, seconds: number): PiecePose {
  'worklet';

  const { airDrag, fallSpeed } = flight;
  const lostSpeed = 1 - Math.exp(-airDrag * seconds);
  const thrown = lostSpeed / airDrag;
  const swing = Math.sin(flight.swayPhase + seconds * FULL_WAVE) * flight.sway;

  return {
    x: flight.startX + flight.speedX * thrown + swing * lostSpeed,
    y: flight.startY + fallSpeed * seconds + (flight.speedY - fallSpeed) * thrown,
    rotateDeg: flight.startAngleDeg + flight.spinDeg * seconds,
    flipDeg: flight.flipDeg * seconds,
  };
}

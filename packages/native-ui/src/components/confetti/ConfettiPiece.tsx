import { useEffect, useState } from 'react';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import type { ConfettiTokens } from '../../tokens/components';

const FULL_TURN_DEG = 360;

export interface ConfettiPieceProps {
  index: number;
  screenW: number;
  screenH: number;
  colors: ReadonlyArray<string>;
  tokens: ConfettiTokens;
}

interface PiecePose {
  x: number;
  y: number;
  rotateDeg: number;
}

interface PieceFlight {
  size: number;
  start: PiecePose;
  end: PiecePose;
  delayMs: number;
  fallMs: number;
  driftMs: number;
  spinMs: number;
  fadeDelayMs: number;
  fadeMs: number;
}

function randomUpTo(limit: number): number {
  return Math.random() * limit;
}

function randomAround(spread: number): number {
  return randomUpTo(spread) - spread / 2;
}

function planFlight({ screenW, screenH, tokens }: ConfettiPieceProps): PieceFlight {
  const delayMs = randomUpTo(tokens.maxDelayMs);
  const start: PiecePose = {
    x: randomUpTo(screenW),
    y: -tokens.spawnOffset - randomUpTo(tokens.spawnSpread),
    rotateDeg: randomUpTo(FULL_TURN_DEG),
  };

  return {
    size: tokens.pieceMinSize + randomUpTo(tokens.pieceSizeRange),
    start,
    end: {
      x: start.x + randomAround(screenW * tokens.driftRatio),
      y: screenH + tokens.exitOffset,
      rotateDeg: start.rotateDeg + tokens.minSpinDeg + randomUpTo(tokens.spinJitterDeg),
    },
    delayMs,
    fallMs: tokens.fallDurationMs + randomUpTo(tokens.fallDurationJitterMs),
    driftMs: tokens.fallDurationMs + randomUpTo(tokens.fallDurationJitterMs),
    spinMs: tokens.spinDurationMs,
    fadeDelayMs: delayMs + tokens.fadeDelayMs,
    fadeMs: tokens.fadeDurationMs,
  };
}

function useFlightStyle(flight: PieceFlight) {
  const { start } = flight;
  const x = useSharedValue(start.x);
  const y = useSharedValue(start.y);
  const rotateDeg = useSharedValue(start.rotateDeg);
  const opacity = useSharedValue(1);

  useEffect(() => {
    const { end, delayMs } = flight;
    const fall = { duration: flight.fallMs, easing: Easing.in(Easing.quad) };

    y.set(withDelay(delayMs, withTiming(end.y, fall)));
    x.set(withDelay(delayMs, withTiming(end.x, { duration: flight.driftMs })));
    rotateDeg.set(withDelay(delayMs, withTiming(end.rotateDeg, { duration: flight.spinMs })));
    opacity.set(withDelay(flight.fadeDelayMs, withTiming(0, { duration: flight.fadeMs })));
  }, [x, y, rotateDeg, opacity, flight]);

  return useAnimatedStyle(() => ({
    left: x.get(),
    top: y.get(),
    transform: [{ rotate: `${rotateDeg.get()}deg` }],
    opacity: opacity.get(),
  }));
}

function pieceShape({ index, colors, tokens }: ConfettiPieceProps, size: number) {
  const isCircle = index % tokens.circleEvery === 0;

  return {
    position: 'absolute',
    width: size,
    height: isCircle ? size : size * tokens.rectHeightRatio,
    borderRadius: isCircle ? size / 2 : tokens.rectRadius,
    backgroundColor: colors[index % colors.length],
  } as const;
}

export function ConfettiPiece(props: ConfettiPieceProps) {
  const [flight] = useState(() => planFlight(props));
  const flightStyle = useFlightStyle(flight);

  return <Animated.View style={[pieceShape(props, flight.size), flightStyle]} />;
}

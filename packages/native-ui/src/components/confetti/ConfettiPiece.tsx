import { useEffect, useState } from 'react';
import { StyleSheet, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import type { ConfettiTokens } from '../../tokens/components';
import { planFlight, poseAt, type FlightArea, type PieceFlight } from './pieceFlight';

const MS_PER_SECOND = 1000;

export interface ConfettiPieceProps {
  index: number;
  area: FlightArea;
  durationMs: number;
  colors: ReadonlyArray<string>;
  tokens: ConfettiTokens;
}

function useFlightStyle(flight: PieceFlight, durationMs: number, fadeMs: number) {
  const elapsedMs = useSharedValue(0);
  const flightMs = Math.max(0, durationMs - flight.delayMs);

  useEffect(() => {
    /* Only the clock runs evenly; the physics gives the move its shape. */
    const clock = withTiming(flightMs, { duration: flightMs, easing: Easing.linear });

    elapsedMs.set(withDelay(flight.delayMs, clock));
  }, [elapsedMs, flight, flightMs]);

  return useAnimatedStyle(() => {
    const pose = poseAt(flight, elapsedMs.get() / MS_PER_SECOND);
    const remaining = (flightMs - elapsedMs.get()) / fadeMs;

    return {
      opacity: elapsedMs.get() > 0 ? Math.min(1, Math.max(0, remaining)) : 0,
      transform: [
        { translateX: pose.x },
        { translateY: pose.y },
        { rotate: `${pose.rotateDeg}deg` },
        { rotateX: `${pose.flipDeg}deg` },
      ],
    };
  }, [elapsedMs, flight, flightMs, fadeMs]);
}

function pieceShape({ index, colors, tokens }: ConfettiPieceProps, size: number): ViewStyle {
  const isCircle = index % tokens.circleEvery === 0;

  return {
    width: size,
    height: isCircle ? size : size * tokens.rectHeightRatio,
    borderRadius: isCircle ? size / 2 : tokens.rectRadius,
    backgroundColor: colors[index % colors.length],
  };
}

export function ConfettiPiece(props: ConfettiPieceProps) {
  const { index, area, durationMs, tokens } = props;
  const [flight] = useState(() => planFlight(index, area, tokens));
  const fadeMs = Math.max(1, tokens.fadeDurationMs);
  const flightStyle = useFlightStyle(flight, durationMs, fadeMs);

  return <Animated.View style={[styles.piece, pieceShape(props, flight.size), flightStyle]} />;
}

const styles = StyleSheet.create({
  piece: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});

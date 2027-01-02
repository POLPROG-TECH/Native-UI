import { useMemo } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import type { ConfettiTokens } from '../../tokens/components';
import { leftToRightProps } from '../../utils/leftToRightProps';
import { ConfettiPiece } from './ConfettiPiece';

interface ConfettiBurstProps {
  burstKey: number;
  particleCount: number;
  durationMs: number;
  colors: ReadonlyArray<string>;
  tokens: ConfettiTokens;
  testID?: string;
}

export function ConfettiBurst({
  burstKey,
  particleCount,
  durationMs,
  colors,
  tokens,
  testID,
}: ConfettiBurstProps) {
  const { width, height } = useWindowDimensions();
  const pieces = useMemo(() => Array.from({ length: particleCount }, (_, i) => i), [particleCount]);

  return (
    <View
      {...leftToRightProps([styles.container, { zIndex: tokens.zIndex }])}
      pointerEvents="none"
      testID={testID}
    >
      {pieces.map((i) => (
        <ConfettiPiece
          key={`${burstKey}-${i}`}
          index={i}
          area={{ width, height }}
          durationMs={durationMs}
          colors={colors}
          tokens={tokens}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});

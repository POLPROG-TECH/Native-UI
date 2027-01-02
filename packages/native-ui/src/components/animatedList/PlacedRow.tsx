import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { type SharedValue } from 'react-native-reanimated';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import type { RowPlacement } from './useListLayout';
import { useRowExit, useRowStyle } from './useRowMotion';

export interface PlacedRowProps {
  placement: RowPlacement;
  top: SharedValue<number>;
  /** 1 while a finger carries the row. */
  lift: SharedValue<number>;
  children: ReactNode;
}

export function PlacedRow({ placement, top, lift, children }: PlacedRowProps) {
  const { isLeaving, isHere, isPlaced, onMeasure, onGone } = placement;
  const rowStyle = useRowStyle({ top, lift, isHere, isPlaced });

  useRowExit(isLeaving, onGone);

  return (
    <Animated.View
      role="listitem"
      onLayout={(event) => onMeasure(event.nativeEvent.layout.height)}
      pointerEvents={isLeaving ? 'none' : 'auto'}
      style={[styles.row, rowStyle]}
      {...(isLeaving ? hiddenFromAccessibility : {})}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    left: 0,
    right: 0,
  },
});

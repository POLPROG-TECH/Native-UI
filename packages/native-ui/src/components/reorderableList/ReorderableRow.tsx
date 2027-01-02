import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  type SharedValue,
} from 'react-native-reanimated';
import { useTheme } from '../../theme';
import { PlacedRow } from '../animatedList/PlacedRow';
import type { RowPlacement } from '../animatedList/useListLayout';
import { useRowTop } from '../animatedList/useRowMotion';
import { ReorderHandle } from './ReorderHandle';
import type { ReorderableRowState } from './types';
import { useRowDrag, type CarryMessage } from './useRowDrag';

export interface ReorderableRowProps {
  row: { index: number; label: string };
  placement: RowPlacement;
  slots: ReadonlyArray<number>;
  isLifted: boolean;
  isEnabled: boolean;
  onCarry: (message: CarryMessage) => void;
  onStep: (by: number) => void;
  children: (state: Omit<ReorderableRowState, 'index'>) => ReactNode;
}

/** Under the row, and seen while a finger carries it. */
function RowShadow({ lift }: { lift: SharedValue<number> }) {
  const { colors, components, elevation } = useTheme();
  const liftStyle = useAnimatedStyle(() => ({ opacity: Math.min(1, lift.get()) }), [lift]);
  const shape = {
    backgroundColor: colors.surface,
    borderRadius: components.animatedList.liftedRadius,
  };

  return <Animated.View style={[StyleSheet.absoluteFill, elevation.lg, shape, liftStyle]} />;
}

export function ReorderableRow({ row, placement, slots, isLifted, ...rest }: ReorderableRowProps) {
  const { isEnabled, onCarry, onStep, children } = rest;
  const top = useRowTop(isLifted ? null : placement.target);
  const lift = useSharedValue(0);
  const plan = useRowDrag(
    { top, lift },
    { index: row.index, isEnabled: isEnabled && placement.isPlaced, slots, onMessage: onCarry },
  );
  const handle = (
    <ReorderHandle plan={plan} rowLabel={row.label} isEnabled={isEnabled} onStep={onStep} />
  );

  return (
    <PlacedRow placement={placement} top={top} lift={lift}>
      <RowShadow lift={lift} />
      {children({ handle, isLifted })}
    </PlacedRow>
  );
}

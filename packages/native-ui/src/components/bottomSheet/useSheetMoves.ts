import { useCallback } from 'react';
import { useSharedValue, type SharedValue } from 'react-native-reanimated';
import { useMoveTo } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';
import { SINGLE_REST, type SheetRests } from './sheetGesture';
import type { SheetDurations } from './sheetTokens';
import { fullHeightOf, restsOf } from './snapPoints';
import type { SnapState } from './useSnapState';

export interface SheetPlace {
  /** Points the sheet is below its highest place. */
  offset: SharedValue<number>;
  /** 1 while a finger holds the sheet. */
  grip: SharedValue<number>;
  /** Known before the sheet is measured when it has snap points, and 0 until then without them. */
  sheetHeight: SharedValue<number>;
}

export function useSheetPlace({ heights = [], index }: SnapState): SheetPlace {
  const fullHeight = fullHeightOf(heights);

  return {
    offset: useSharedValue(restsOf(heights, fullHeight)[index] ?? 0),
    grip: useSharedValue(0),
    sheetHeight: useSharedValue(fullHeight),
  };
}

export type SheetMoves = ReturnType<typeof useSheetMoves>;

function useHold({ grip }: SheetPlace) {
  const { duration } = useTheme();
  const moveTo = useMoveTo();

  return useCallback(
    (isHeld: boolean) => {
      'worklet';

      grip.set(moveTo(isHeld ? 1 : 0, { durationMs: duration.fast, spring: MOTION_KIND.touch }));
    },
    [duration.fast, grip, moveTo],
  );
}

/** Both a gesture and React start these moves, so all of them are worklets. */
export function useSheetMoves(
  place: SheetPlace,
  { enterMs, exitMs }: SheetDurations,
  { heights }: SnapState,
) {
  const { offset, sheetHeight } = place;
  const moveTo = useMoveTo();
  const rests = useCallback((): SheetRests => {
    'worklet';

    return heights ? restsOf(heights, sheetHeight.get()) : SINGLE_REST;
  }, [heights, sheetHeight]);
  const settle = useCallback(
    (index: number, velocity: number) => {
      'worklet';

      const move = { durationMs: enterMs, spring: MOTION_KIND.surface, velocity };

      offset.set(moveTo(rests()[index] ?? 0, move));
    },
    [enterMs, moveTo, offset, rests],
  );
  const leave = useCallback(
    (velocity: number) => {
      'worklet';

      const move = { durationMs: exitMs, spring: MOTION_KIND.surface, velocity };

      offset.set(moveTo(sheetHeight.get(), move));
    },
    [exitMs, moveTo, offset, sheetHeight],
  );

  return { rests, settle, leave, hold: useHold(place) };
}

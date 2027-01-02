import { useMemo } from 'react';
import { placeRows, type ListRow, type ListRows } from './listRows';
import type { useListRows } from './useListRows';
import { UNPLACED } from './useRowMotion';

export interface RowPlacement {
  /** Where the row belongs, `null` while nobody knows or while it leaves. */
  target: number | null;
  isLeaving: boolean;
  isHere: boolean;
  isPlaced: boolean;
  onMeasure: (height: number) => void;
  onGone: () => void;
}

type ListRowsState<T> = ReturnType<typeof useListRows<T>>;

/** @param order The rows as they should stand, which a drag changes before the data does. */
export function useListLayout<T>(list: ListRowsState<T>, order: ListRows<T>, gap: number) {
  const { heights, isPlaced } = list;
  const { tops, total } = useMemo(() => placeRows(order, heights, gap), [order, heights, gap]);
  const placementOf = ({ key, isLeaving }: ListRow<T>): RowPlacement => {
    const hasPlace = isPlaced && !isLeaving;
    const isReadyToShow = !isPlaced || heights.has(key);

    return {
      target: hasPlace ? (tops.get(key) ?? null) : null,
      isLeaving,
      isHere: !isLeaving && isReadyToShow,
      isPlaced,
      onMeasure: (height) => list.onMeasure(key, height),
      onGone: () => list.onGone(key),
    };
  };

  return { placementOf, total: isPlaced ? total : UNPLACED };
}

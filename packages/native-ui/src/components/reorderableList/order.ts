import type { ListRows, RowHeights } from '../animatedList/listRows';

export function moveItem<T>(items: ReadonlyArray<T>, from: number, to: number): T[] {
  const moved = items.filter((_item, index) => index !== from);

  moved.splice(to, 0, ...items.slice(from, from + 1));

  return moved;
}

/** @returns For every place in the list, how far from the top the carried row stands there. */
export function slotsFor<T>(
  carried: string,
  { rows, heights, gap }: { rows: ListRows<T>; heights: RowHeights; gap: number },
): ReadonlyArray<number> {
  const slots = [0];
  let end = 0;

  rows
    .filter(({ key, isLeaving }) => !isLeaving && key !== carried)
    .forEach(({ key }) => {
      end += (heights.get(key) ?? 0) + gap;
      slots.push(end);
    });

  return slots;
}

export function nearestSlot(top: number, slots: ReadonlyArray<number>): number {
  'worklet';

  const distances = slots.map((slot) => Math.abs(slot - top));

  return Math.max(0, distances.indexOf(Math.min(...distances)));
}

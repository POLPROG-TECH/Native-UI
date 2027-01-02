export interface ListRow<T> {
  key: string;
  item: T;
  /** Place in the data. A row that leaves keeps the last one it had. */
  index: number;
  isLeaving: boolean;
}

export type ListRows<T> = ReadonlyArray<ListRow<T>>;

export function toRows<T>(
  data: ReadonlyArray<T>,
  keyOf: (item: T, index: number) => string,
): ListRows<T> {
  return data.map((item, index) => ({ key: keyOf(item, index), item, index, isLeaving: false }));
}

/** @returns The rows of `next`, with every row that is gone behind the one it followed. */
export function mergeRows<T>(shown: ListRows<T>, next: ListRows<T>): ListRows<T> {
  const staying = new Set(next.map(({ key }) => key));
  const merged = [...next];

  shown.forEach((row, place) => {
    if (staying.has(row.key)) {
      return;
    }

    const before = shown[place - 1]?.key;
    const anchor = merged.findIndex(({ key }) => key === before);

    merged.splice(anchor + 1, 0, { ...row, isLeaving: true });
  });

  return merged;
}

export type RowHeights = ReadonlyMap<string, number>;

export interface RowPlaces {
  /** Points from the top of the list, by the key of the row. */
  tops: ReadonlyMap<string, number>;
  /** Height of the whole list. */
  total: number;
}

/** A row nobody has measured yet takes no room, so the others wait for it where they are. */
export function placeRows<T>(rows: ListRows<T>, heights: RowHeights, gap: number): RowPlaces {
  const tops = new Map<string, number>();
  let end = -gap;

  rows
    .filter(({ isLeaving }) => !isLeaving)
    .forEach(({ key }) => {
      const height = heights.get(key);

      tops.set(key, end + gap);
      end += height === undefined ? 0 : height + gap;
    });

  return { tops, total: Math.max(0, end) };
}

export function isEveryRowMeasured<T>(rows: ListRows<T>, heights: RowHeights): boolean {
  return rows.every(({ key }) => heights.has(key));
}

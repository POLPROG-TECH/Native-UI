import { useCallback, useState } from 'react';
import { useTheme } from '../../theme';
import { isEveryRowMeasured, mergeRows, toRows, type ListRows, type RowHeights } from './listRows';
import type { AnimatedListProps } from './types';

type RowSource<T> = Pick<AnimatedListProps<T>, 'data' | 'keyExtractor'>;

/** Keeps a removed row until it has faded out. */
function useShownRows<T>({ data, keyExtractor }: RowSource<T>) {
  const { reduceAnimations } = useTheme();
  const [shown, setShown] = useState(() => ({ data, rows: toRows(data, keyExtractor) }));

  if (shown.data !== data) {
    const next = toRows(data, keyExtractor);

    setShown({ data, rows: reduceAnimations ? next : mergeRows(shown.rows, next) });
  }

  const drop = useCallback((gone: string) => {
    setShown((last) => ({
      ...last,
      rows: last.rows.filter(({ key, isLeaving }) => key !== gone || !isLeaving),
    }));
  }, []);

  return { rows: shown.rows, drop };
}

function useRowHeights() {
  const [heights, setHeights] = useState<RowHeights>(new Map());
  const measure = useCallback((key: string, height: number) => {
    setHeights((known) => (known.get(key) === height ? known : new Map(known).set(key, height)));
  }, []);
  const forget = useCallback((key: string) => {
    setHeights((known) => new Map([...known].filter(([other]) => other !== key)));
  }, []);

  return { heights, measure, forget };
}

/** The first rows lie in the normal flow until all of them are measured. */
function useIsPlaced<T>(rows: ListRows<T>, heights: RowHeights): boolean {
  const [isPlaced, setPlaced] = useState(false);

  if (!isPlaced && isEveryRowMeasured(rows, heights)) {
    setPlaced(true);
  }

  return isPlaced;
}

export function useListRows<T>(source: RowSource<T>) {
  const { rows, drop } = useShownRows(source);
  const { heights, measure, forget } = useRowHeights();
  const isPlaced = useIsPlaced(rows, heights);
  const onGone = useCallback(
    (key: string) => {
      drop(key);
      forget(key);
    },
    [drop, forget],
  );

  return { rows, heights, isPlaced, onMeasure: measure, onGone };
}

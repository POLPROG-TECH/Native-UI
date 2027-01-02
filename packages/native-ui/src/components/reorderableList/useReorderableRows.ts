import { useTheme } from '../../theme';
import type { ListRow } from '../animatedList/listRows';
import { useListLayout } from '../animatedList/useListLayout';
import { useListRows } from '../animatedList/useListRows';
import { slotsFor } from './order';
import type { ReorderableRowProps } from './ReorderableRow';
import type { ReorderableListProps } from './types';
import { useReorder } from './useReorder';

export function useReorderableRows<T>(props: ReorderableListProps<T>) {
  const tokens = useTheme().components.animatedList;
  const { renderItem, itemLabel, disabled = false, gap = tokens.gap } = props;
  const list = useListRows(props);
  const { rows, heights } = list;
  const { order, carriedKey, result, onCarry, step } = useReorder(props, rows);
  const { placementOf, total } = useListLayout(list, order, gap);
  const rowPropsOf = (row: ListRow<T>): ReorderableRowProps => ({
    row: { index: row.index, label: itemLabel(row.item) },
    placement: placementOf(row),
    slots: slotsFor(row.key, { rows, heights, gap }),
    isLifted: row.key === carriedKey,
    isEnabled: !disabled,
    onCarry: (message) => onCarry(row, message),
    onStep: (by) => step(row, by),
    children: (state) => renderItem(row.item, { ...state, index: row.index }),
  });

  return { rows, rowPropsOf, gap, total, result };
}

import { ListFrame } from './animatedList/ListFrame';
import { LiveMessage } from './reorderableList/LiveMessage';
import { ReorderableRow } from './reorderableList/ReorderableRow';
import type { ReorderableListProps } from './reorderableList/types';
import { useReorderableRows } from './reorderableList/useReorderableRows';

export type { ReorderableListProps, ReorderableRowState, RowMove } from './reorderableList/types';

/**
 * A list whose rows the user puts in order. A finger drags a row by its handle
 * and the others make room. The arrow keys move the row of a focused handle, and
 * a screen reader offers "Move up" and "Move down" there and says where it went.
 *
 * It draws every row and does not scroll by itself while a row is dragged, so
 * keep it for lists that fit on a screen or two, such as favorites or the steps
 * of a plan. Times and sizes come from `theme.components.animatedList`.
 *
 * @example
 * ```tsx
 * <ReorderableList
 *   data={accounts}
 *   keyExtractor={(account) => account.id}
 *   itemLabel={(account) => account.name}
 *   renderItem={(account, { handle }) => (
 *     <ListItem title={account.name} trailing={handle} omitSpacing />
 *   )}
 *   onReorder={setAccounts}
 * />
 * ```
 */
export function ReorderableList<T>(props: ReorderableListProps<T>) {
  const { rows, rowPropsOf, gap, total, result } = useReorderableRows(props);

  return (
    <ListFrame
      total={total}
      gap={gap}
      style={props.style}
      testID={props.testID}
      message={<LiveMessage>{result}</LiveMessage>}
    >
      {rows.map((row) => (
        <ReorderableRow key={row.key} {...rowPropsOf(row)} />
      ))}
    </ListFrame>
  );
}

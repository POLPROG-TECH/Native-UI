import type { ReactNode } from 'react';
import { useSharedValue } from 'react-native-reanimated';
import { useTheme } from '../theme';
import { ListFrame } from './animatedList/ListFrame';
import { PlacedRow } from './animatedList/PlacedRow';
import type { AnimatedListProps } from './animatedList/types';
import { useListLayout, type RowPlacement } from './animatedList/useListLayout';
import { useListRows } from './animatedList/useListRows';
import { useRowTop } from './animatedList/useRowMotion';

export type { AnimatedListProps } from './animatedList/types';

function AnimatedRow({ placement, children }: { placement: RowPlacement; children: ReactNode }) {
  const top = useRowTop(placement.target);
  const lift = useSharedValue(0);

  return (
    <PlacedRow placement={placement} top={top} lift={lift}>
      {children}
    </PlacedRow>
  );
}

/**
 * A list whose rows move to their new places when the data changes: a new row
 * fades in while the others make room, a removed one fades out while they close
 * the gap. A second change during the move bends it from where the rows are.
 *
 * It draws every row, so put it in a `ScrollView` and keep it for short lists,
 * such as a cart or an inbox of the day. For hundreds of rows take a `FlatList`.
 * Times and sizes come from `theme.components.animatedList`.
 *
 * @example
 * ```tsx
 * <AnimatedList
 *   data={tasks}
 *   keyExtractor={(task) => task.id}
 *   renderItem={(task) => <ListItem title={task.title} omitSpacing />}
 * />
 * ```
 */
export function AnimatedList<T>(props: AnimatedListProps<T>) {
  const tokens = useTheme().components.animatedList;
  const { renderItem, gap = tokens.gap } = props;
  const list = useListRows(props);
  const { placementOf, total } = useListLayout(list, list.rows, gap);

  return (
    <ListFrame total={total} gap={gap} style={props.style} testID={props.testID}>
      {list.rows.map((row) => (
        <AnimatedRow key={row.key} placement={placementOf(row)}>
          {renderItem(row.item, row.index)}
        </AnimatedRow>
      ))}
    </ListFrame>
  );
}

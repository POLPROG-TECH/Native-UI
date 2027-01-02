import { useState } from 'react';
import { useTheme } from '../../theme';
import { announceOnIOS } from '../../utils/announce';
import { getHaptics } from '../../utils/haptics';
import type { ListRow, ListRows } from '../animatedList/listRows';
import { moveItem } from './order';
import type { ReorderableListProps } from './types';
import { CARRY_EVENT, type CarryMessage } from './useRowDrag';

interface Carry {
  key: string;
  to: number;
}

/** The data can change under a carried row, and even lose it. */
function useCarry<T>(rows: ListRows<T>) {
  const [carry, setCarry] = useState<Carry | null>(null);
  const staying = rows.filter(({ isLeaving }) => !isLeaving);
  const from = staying.findIndex(({ key }) => key === carry?.key);
  const isGone = carry !== null && from < 0;

  if (isGone) {
    setCarry(null);
  }

  return {
    order: carry && !isGone ? moveItem(staying, from, carry.to) : staying,
    carriedKey: carry?.key ?? null,
    setCarry,
  };
}

type Commit = (from: number, to: number) => void;

/** For keys and screen readers, which cannot see where the row went. */
function useSpokenStep<T>({ data, itemLabel }: ReorderableListProps<T>, commit: Commit) {
  const { labels } = useTheme();
  const [result, setResult] = useState('');
  const step = ({ item, index, isLeaving }: ListRow<T>, by: number) => {
    const to = Math.min(Math.max(index + by, 0), data.length - 1);

    if (isLeaving || to === index) {
      return;
    }

    const message = labels.movedTo(itemLabel(item), to + 1, data.length);

    commit(index, to);
    setResult(message);
    announceOnIOS(message);
  };

  return { step, result };
}

export function useReorder<T>(props: ReorderableListProps<T>, rows: ListRows<T>) {
  const { data, onReorder, haptic = 'selection' } = props;
  const { order, carriedKey, setCarry } = useCarry(rows);
  const commit: Commit = (from, to) => {
    if (from !== to) {
      onReorder(moveItem(data, from, to), { from, to });
    }
  };

  const onCarry = ({ key, index, isLeaving }: ListRow<T>, { event, to }: CarryMessage) => {
    const isDropped = event === CARRY_EVENT.dropped;

    if (isLeaving) {
      return;
    }

    setCarry(isDropped ? null : { key, to });

    if (isDropped) {
      commit(index, to);
    } else if (event === CARRY_EVENT.moved && haptic) {
      getHaptics()[haptic]();
    }
  };

  return {
    order,
    carriedKey,
    onCarry,
    ...useSpokenStep(props, commit),
  };
}

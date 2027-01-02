import type { ReactNode } from 'react';
import type { HapticsInterface } from '../../utils/haptics';
import type { AnimatedListProps } from '../animatedList/types';

export interface ReorderableRowState {
  index: number;
  /** Put it into the row: a finger drags the row by it, and keys and screen readers move it. */
  handle: ReactNode;
  /** Whether a finger carries the row now. */
  isLifted: boolean;
}

export interface RowMove {
  from: number;
  to: number;
}

export interface ReorderableListProps<T> extends Omit<AnimatedListProps<T>, 'renderItem'> {
  renderItem: (item: T, row: ReorderableRowState) => ReactNode;
  /** Names a row for screen readers, for example by its title. */
  itemLabel: (item: T) => string;
  /** Called once, when a row is let go at another place. Keep `data` as the new order. */
  onReorder: (data: T[], move: RowMove) => void;
  /** Rows stay where they are. @default false */
  disabled?: boolean;
  /** Played when the row passes another one, or `false`. @default 'selection' */
  haptic?: keyof HapticsInterface | false;
}

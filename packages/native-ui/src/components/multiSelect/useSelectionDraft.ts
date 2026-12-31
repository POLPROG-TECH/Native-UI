import { useState } from 'react';
import type { SelectOption } from '../select/types';
import { MULTI_SELECT_COMMIT, type MultiSelectProps } from './types';

type SelectionDraftInput<T extends string> = Pick<
  MultiSelectProps<T>,
  'value' | 'onChange' | 'commitOn' | 'maxSelected'
> & {
  selected: ReadonlyArray<SelectOption<T>>;
};

export interface SelectionDraft<T extends string> {
  values: ReadonlyArray<T>;
  isFull: boolean;
  toggle: (option: SelectOption<T>) => void;
  clear: () => void;
  confirm: () => void;
}

function isSameSelection<T>(a: ReadonlyArray<T>, b: ReadonlyArray<T>): boolean {
  return a.length === b.length && a.every((value) => b.includes(value));
}

function toggled<T>(values: ReadonlyArray<T>, value: T, isFull: boolean): ReadonlyArray<T> {
  if (values.includes(value)) {
    return values.filter((chosen) => chosen !== value);
  }

  return isFull ? values : [...values, value];
}

function lockedValues<T extends string>(
  values: ReadonlyArray<T>,
  selected: ReadonlyArray<SelectOption<T>>,
): T[] {
  const locked = new Set(selected.filter(({ disabled }) => disabled).map(({ value }) => value));

  return values.filter((value) => locked.has(value));
}

export function useSelectionDraft<T extends string>(
  props: SelectionDraftInput<T>,
): SelectionDraft<T> {
  const { value, onChange, selected, maxSelected = Infinity } = props;
  const isImmediate = props.commitOn === MULTI_SELECT_COMMIT.change;
  const [draft, setDraft] = useState(value);
  const values = isImmediate ? value : draft;
  const isFull = values.length >= maxSelected;

  const update = (next: ReadonlyArray<T>) => {
    if (isImmediate && next !== values) {
      onChange([...next]);
    }

    setDraft(next);
  };

  const confirm = () => {
    if (!isImmediate && !isSameSelection(draft, value)) {
      onChange([...draft]);
    }
  };

  return {
    values,
    isFull,
    toggle: (option) => update(toggled(values, option.value, isFull)),
    clear: () => update(lockedValues(values, selected)),
    confirm,
  };
}

import { useMemo, useState } from 'react';
import { isSameList } from '../../utils/isSameList';
import type { SelectOption, SelectSearchProps } from './types';

interface SelectedOptionsInput<T extends string> {
  values: ReadonlyArray<T>;
  options: ReadonlyArray<SelectOption<T>>;
  described: ReadonlyArray<SelectOption<T>> | undefined;
  source: Pick<SelectSearchProps, 'onSearch' | 'onEndReached'>;
}

type OptionsByValue<T extends string> = ReadonlyMap<T, SelectOption<T>>;

function byValue<T extends string>(options: ReadonlyArray<SelectOption<T>>): OptionsByValue<T> {
  return new Map(options.map((option) => [option.value, option]));
}

/**
 * Where the app loads the options in parts, a search can take a selected one
 * out of `options`, so the last known one is used.
 */
export function useSelectedOptions<T extends string>(
  input: SelectedOptionsInput<T>,
): ReadonlyArray<SelectOption<T>> {
  const { values, options, described, source } = input;
  const isPartial = Boolean(source.onSearch ?? source.onEndReached);
  /*
   * Kept for whole lists as well: apps give `onEndReached` only while there is
   * more to load, and may start over.
   */
  const [lastKnown, setLastKnown] = useState<ReadonlyArray<SelectOption<T>>>([]);
  const loaded = useMemo(() => byValue([...(described ?? []), ...options]), [described, options]);
  const selected = useMemo(() => {
    const remembered = byValue(isPartial ? lastKnown : []);

    return [...new Set(values)].flatMap(
      (value) => loaded.get(value) ?? remembered.get(value) ?? [],
    );
  }, [values, loaded, lastKnown, isPartial]);

  if (!isSameList(selected, lastKnown)) {
    setLastKnown(selected);
  }

  return selected;
}

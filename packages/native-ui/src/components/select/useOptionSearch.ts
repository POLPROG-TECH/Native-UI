import { useEffect, useMemo, useState } from 'react';
import { useLatestRef } from '../../hooks/useLatestRef';
import { createTextMatcher } from '../../utils/foldText';
import type { SelectOption, SelectSearchProps } from './types';

export interface OptionSearch<T extends string> {
  isSearchable: boolean;
  query: string;
  setQuery: (query: string) => void;
  matches: ReadonlyArray<SelectOption<T>>;
}

function useClearedSearch(query: string, onSearch: SelectSearchProps['onSearch']): void {
  const queryRef = useLatestRef(query);
  const onSearchRef = useLatestRef(onSearch);

  useEffect(
    () => () => {
      if (queryRef.current) {
        onSearchRef.current?.('');
      }
    },
    [queryRef, onSearchRef],
  );
}

export function useOptionSearch<T extends string>(
  options: ReadonlyArray<SelectOption<T>>,
  { searchable, onSearch }: SelectSearchProps,
): OptionSearch<T> {
  const [query, setLocalQuery] = useState('');
  const isLocal = onSearch === undefined;

  useClearedSearch(query, onSearch);

  const matches = useMemo(() => {
    if (!isLocal || !query) {
      return options;
    }

    const isMatch = createTextMatcher(query);

    return options.filter(({ label }) => isMatch(label));
  }, [options, query, isLocal]);

  const setQuery = (next: string) => {
    setLocalQuery(next);
    onSearch?.(next);
  };

  return { isSearchable: searchable ?? !isLocal, query, setQuery, matches };
}

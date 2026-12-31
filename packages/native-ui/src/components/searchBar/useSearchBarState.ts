import { useCallback, useEffect, useRef, useState, type ComponentRef, type RefObject } from 'react';
import type { TextInput } from 'react-native';
import { useLatestRef } from '../../hooks/useLatestRef';
import { useTimer } from '../../hooks/useTimer';
import { useTheme } from '../../theme';

type TextInputRef = ComponentRef<typeof TextInput>;

interface DebouncedEmit<T> {
  schedule: (value: T) => void;
  cancel: () => void;
  isPending: () => boolean;
}

function useDebouncedEmit<T>(emit: (value: T) => void, delayMs: number): DebouncedEmit<T> {
  const { start, stop, isWaiting } = useTimer();
  const latestEmit = useLatestRef(emit);
  const schedule = useCallback(
    (value: T) => start(() => latestEmit.current(value), delayMs),
    [delayMs, latestEmit, start],
  );

  return { schedule, cancel: stop, isPending: isWaiting };
}

/**
 * Skipped while an edit is in flight: the echo of an older value would erase
 * what was typed since.
 */
function useSyncFromProp(
  value: string,
  isPending: () => boolean,
  setLocalValue: (value: string) => void,
): void {
  useEffect(() => {
    if (isPending()) {
      return;
    }

    setLocalValue(value);
  }, [value, isPending, setLocalValue]);
}

export interface SearchBarState {
  localValue: string;
  inputRef: RefObject<TextInputRef | null>;
  handleChangeText: (text: string) => void;
  handleClear: () => void;
}

export function useSearchBarState(
  value: string,
  onChangeText: (text: string) => void,
  debounceMs: number | undefined,
): SearchBarState {
  const defaultDelay = useTheme().components.searchBar.debounceMs;
  const [localValue, setLocalValue] = useState(value);
  const inputRef = useRef<TextInputRef>(null);
  const { schedule, cancel, isPending } = useDebouncedEmit(
    onChangeText,
    debounceMs ?? defaultDelay,
  );

  useSyncFromProp(value, isPending, setLocalValue);

  const handleChangeText = useCallback(
    (text: string) => {
      setLocalValue(text);
      schedule(text);
    },
    [schedule],
  );

  const handleClear = useCallback(() => {
    cancel();
    setLocalValue('');
    onChangeText('');
    inputRef.current?.blur();
  }, [cancel, onChangeText]);

  return { localValue, inputRef, handleChangeText, handleClear };
}

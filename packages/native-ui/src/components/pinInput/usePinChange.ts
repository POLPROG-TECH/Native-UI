import { useLayoutEffect, useReducer, useRef } from 'react';
import { sanitizePin } from './pinValue';

export interface PinChangeOptions {
  value: string;
  onChangeText: (value: string) => void;
  onComplete?: (value: string) => void;
}

/**
 * The last completed code is remembered, because the platform can report the
 * same text again while `value` still holds the old one. An incomplete value
 * clears it, so the same code can complete again.
 */
export function usePinChange(options: PinChangeOptions, length: number): (text: string) => void {
  const { value, onChangeText, onComplete } = options;
  const lastCompleted = useRef<string | null>(null);
  const [completions, countCompletion] = useReducer((count: number) => count + 1, 0);

  useLayoutEffect(() => {
    if (value.length < length) {
      lastCompleted.current = null;
    }
  }, [value, length, completions]);

  return (text: string) => {
    const next = sanitizePin(text, length);

    if (next !== value) {
      onChangeText(next);
    }

    if (next.length < length) {
      lastCompleted.current = null;

      return;
    }

    if (next === value || next === lastCompleted.current) {
      return;
    }

    lastCompleted.current = next;
    countCompletion();
    onComplete?.(next);
  };
}

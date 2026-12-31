import { useState } from 'react';

/**
 * Adjusts during render, because an effect would do it one render too late.
 * `adjust` may only set state of the calling component.
 */
export function useAdjustOnChange<T extends string | boolean>(
  value: T,
  adjust: (value: T) => void,
): void {
  const [previous, setPrevious] = useState(value);

  if (previous === value) {
    return;
  }

  setPrevious(value);
  adjust(value);
}

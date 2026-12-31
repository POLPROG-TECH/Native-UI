import { useState } from 'react';

/** Only for plain data: JSON drops functions, so labels use `useShallowStable`. */
export function useJsonStable<T>(value: T): T {
  const key = value === undefined ? '' : JSON.stringify(value);
  const [stable, setStable] = useState({ key, value });

  if (stable.key === key) {
    return stable.value;
  }

  setStable({ key, value });

  return value;
}

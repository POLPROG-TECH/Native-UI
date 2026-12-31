import { useState } from 'react';
import { typedKeys } from '../utils/typedKeys';

function shallowEqual<T extends object>(a: T, b: T): boolean {
  const aKeys = typedKeys(a);

  if (aKeys.length !== Object.keys(b).length) {
    return false;
  }

  return aKeys.every((key) => Object.is(a[key], b[key]));
}

export function useShallowStable<T extends object>(value: T | undefined): T | undefined {
  const [stable, setStable] = useState(value);
  const isUnchanged =
    stable === value ||
    (stable !== undefined && value !== undefined && shallowEqual(stable, value));

  if (isUnchanged) {
    return stable;
  }

  setStable(value);

  return value;
}

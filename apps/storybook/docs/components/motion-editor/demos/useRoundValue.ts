import { useState } from 'react';

/** A value that the component changes by itself and that also moves on with every round. */
export function useRoundValue<Value>(round: number, start: Value, next: (current: Value) => Value) {
  const [seenRound, setSeenRound] = useState(round);
  const [value, setValue] = useState(start);

  if (seenRound !== round) {
    setSeenRound(round);
    setValue(next(value));
  }

  return [value, setValue] as const;
}

export const flip = (isOn: boolean) => !isOn;

export const increase = (count: number) => count + 1;

import { createContext, useContext, useEffect, useState } from 'react';

const FIRST_STEP_MS = 120;
const STEP_MS = 1300;

/** Whether the pointer or the focus is on the card around a miniature. */
export const CardActivityContext = createContext(false);

/**
 * Counts up while the card is active and goes back to 0 afterwards. Nothing moves
 * on its own, so a page full of miniatures stays calm.
 */
export function useDemoStep(): number {
  const isActive = useContext(CardActivityContext);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      return undefined;
    }

    const advance = () => setStep((current) => current + 1);
    const first = setTimeout(advance, FIRST_STEP_MS);
    const rest = setInterval(advance, STEP_MS);

    return () => {
      clearTimeout(first);
      clearInterval(rest);
      setStep(0);
    };
  }, [isActive]);

  return step;
}

/** Goes through the values one by one and starts again. */
export function useDemoValue<Value>(values: readonly [Value, ...Value[]]): Value {
  const step = useDemoStep();

  return values[step % values.length] ?? values[0];
}

const OFF_THEN_ON = [false, true] as const;
const ON_THEN_OFF = [true, false] as const;

export function useDemoToggle(isOnAtRest = false): boolean {
  return useDemoValue<boolean>(isOnAtRest ? ON_THEN_OFF : OFF_THEN_ON);
}

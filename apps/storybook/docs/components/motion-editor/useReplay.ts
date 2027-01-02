import { useCallback, useEffect, useRef, useState } from 'react';

/** Long enough to drag a slider without a new start at every step. */
const SETTLE_MS = 250;

/** Counts the rounds of a demo: on request, and once its motion has been changed. */
export function useReplay(speed: number, bounce: number) {
  const [count, setCount] = useState(0);
  const shown = useRef({ speed, bounce });
  const play = useCallback(() => setCount((current) => current + 1), []);

  useEffect(() => {
    if (shown.current.speed === speed && shown.current.bounce === bounce) {
      return undefined;
    }

    const timer = setTimeout(() => {
      shown.current = { speed, bounce };
      play();
    }, SETTLE_MS);

    return () => clearTimeout(timer);
  }, [speed, bounce, play]);

  return { count, play };
}

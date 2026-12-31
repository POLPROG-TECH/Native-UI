import { useEffect, useState } from 'react';
import { stopTimer } from '../utils/stopTimer';

class Timer {
  private waiting: ReturnType<typeof setTimeout> | null = null;

  readonly start = (run: () => void, delayMs: number): void => {
    this.stop();
    this.waiting = setTimeout(() => {
      this.waiting = null;
      run();
    }, delayMs);
  };

  readonly stop = (): void => {
    stopTimer(this.waiting);
    this.waiting = null;
  };

  readonly isWaiting = (): boolean => this.waiting !== null;
}

export function useTimer(): Timer {
  const [timer] = useState(() => new Timer());

  useEffect(() => timer.stop, [timer]);

  return timer;
}

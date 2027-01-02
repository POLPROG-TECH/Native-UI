import { stopTimer } from './stopTimer';

/** One delayed call that can wait and then go on with the time it had left. */
export class PausableTimer {
  private run: (() => void) | null = null;
  private waiting: ReturnType<typeof setTimeout> | null = null;
  private remainingMs = 0;
  private startedAt = 0;

  readonly start = (run: () => void, delayMs: number): void => {
    this.stop();
    this.run = run;
    this.remainingMs = delayMs;
    this.resume();
  };

  readonly pause = (): void => {
    if (this.waiting === null) {
      return;
    }

    stopTimer(this.waiting);
    this.waiting = null;
    this.remainingMs -= Date.now() - this.startedAt;
  };

  readonly resume = (): void => {
    if (this.run === null || this.waiting !== null) {
      return;
    }

    this.startedAt = Date.now();
    this.waiting = setTimeout(this.finish, Math.max(0, this.remainingMs));
  };

  readonly stop = (): void => {
    stopTimer(this.waiting);
    this.waiting = null;
    this.run = null;
  };

  private readonly finish = (): void => {
    const run = this.run;

    this.stop();
    run?.();
  };
}

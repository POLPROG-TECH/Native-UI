import { stopTimer } from '../../utils/stopTimer';

/** Longest delay timers accept; a larger one overflows and fires at once. */
const MAX_TIMEOUT_MS = 2_147_483_647;

/**
 * The label rounds down, so it changes just past a whole multiple of `tickMs`.
 * A tick on the multiple itself would show the old number again and then skip
 * one.
 */
function nextDelay(remaining: number, tickMs: number): number {
  const untilChange = (remaining % tickMs) + 1;

  return Math.max(0, Math.min(untilChange, remaining, MAX_TIMEOUT_MS));
}

export interface TickOptions {
  target: number;
  tickMs: number;
  onTick: () => void;
}

/** Time stands still between ticks, so a render that React repeats gives the same result. */
export class CountdownClock {
  private target = Number.NaN;
  private now = 0;

  nowFor(target: number): number {
    if (!Object.is(target, this.target)) {
      this.target = target;
      this.now = Date.now();
    }

    return this.now;
  }

  start({ target, tickMs, onTick }: TickOptions): () => void {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const schedule = () => {
      if (!Number.isFinite(target) || this.nowFor(target) >= target) {
        return;
      }

      timer = setTimeout(tick, nextDelay(target - Date.now(), tickMs));
    };

    const tick = () => {
      this.now = Date.now();
      onTick();
      schedule();
    };

    /* Time also passes while nothing ticks: in a hidden `<Activity>`, or before `tickMs` got shorter. */
    const isBehind = Date.now() - this.nowFor(target) >= tickMs;

    if (isBehind) {
      tick();
    } else {
      schedule();
    }

    return () => stopTimer(timer);
  }
}

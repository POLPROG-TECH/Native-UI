import { useEffect } from 'react';

const PERIOD_MS = 100;
const BLOCKED_MS = 80;

function block(durationMs: number): void {
  const end = performance.now() + durationMs;

  while (performance.now() < end) {
    /* Work of an app, such as parsing an answer of a server. */
  }
}

/** Leaves JavaScript only a fifth of its time. What runs on the UI thread does not feel it. */
export function useBusyJavaScript(isBusy: boolean): void {
  useEffect(() => {
    if (!isBusy) {
      return undefined;
    }

    const timer = setInterval(() => block(BLOCKED_MS), PERIOD_MS);

    return () => clearInterval(timer);
  }, [isBusy]);
}

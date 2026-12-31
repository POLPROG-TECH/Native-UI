import { useCallback, useEffect, useRef, useState } from 'react';
import { reportRefusedCopy } from './clipboardRecovery';

export const COPY_STATUS = { idle: 'idle', copied: 'copied', failed: 'failed' } as const;

export type CopyStatus = (typeof COPY_STATUS)[keyof typeof COPY_STATUS];

type CopyOutcome = Exclude<CopyStatus, typeof COPY_STATUS.idle>;

/** The API is missing outside secure contexts, which reads as a failure too. */
async function writeClipboard(value: string): Promise<CopyOutcome> {
  try {
    await navigator.clipboard.writeText(value);

    return COPY_STATUS.copied;
  } catch {
    reportRefusedCopy(value);

    return COPY_STATUS.failed;
  }
}

export function useCopyFeedback(resetMs: number): {
  status: CopyStatus;
  copy: (value: string) => Promise<CopyStatus>;
} {
  const [status, setStatus] = useState<CopyStatus>(COPY_STATUS.idle);
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const copy = useCallback(
    async (value: string) => {
      const outcome = await writeClipboard(value);

      window.clearTimeout(resetTimer.current);
      setStatus(outcome);
      resetTimer.current = window.setTimeout(() => setStatus(COPY_STATUS.idle), resetMs);

      return outcome;
    },
    [resetMs],
  );

  return { status, copy };
}

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { useLatestRef } from '../../hooks/useLatestRef';
import { useShallowStable } from '../../theme/useShallowStable';
import { devWarn } from '../../utils/devWarn';
import { CountdownClock } from './CountdownClock';
import type { CountdownUnits } from './types';

function useTickingNow(target: number, tickMs: number): number {
  const [clock] = useState(() => new CountdownClock());
  const subscribe = useCallback(
    (onTick: () => void) => clock.start({ target, tickMs, onTick }),
    [clock, target, tickMs],
  );
  const getNow = () => clock.nowFor(target);

  return useSyncExternalStore(subscribe, getNow, getNow);
}

/**
 * `onExpire` fires again only after the countdown has run in between: a target
 * worked out in render, such as `Date.now() - 5`, is a new one each time and
 * would never stop calling it.
 */
export function useCountdown(target: number, tickMs: number, onExpire?: () => void): number {
  const now = useTickingNow(target, tickMs);
  const isValid = Number.isFinite(target);
  const remaining = isValid ? target - now : 0;
  const expired = remaining <= 0;
  const wasExpiryReported = useRef(false);
  const onExpireRef = useLatestRef(onExpire);

  useEffect(() => {
    if (!isValid) {
      devWarn('Countdown: `to` is not a valid date. It is shown as expired.');
    }
  }, [isValid]);

  useEffect(() => {
    if (!expired) {
      wasExpiryReported.current = false;

      return;
    }

    if (!isValid || wasExpiryReported.current) {
      return;
    }

    wasExpiryReported.current = true;
    onExpireRef.current?.();
  }, [expired, isValid, onExpireRef]);

  return remaining;
}

export function useCountdownUnits(
  defaults: CountdownUnits,
  overrides: Partial<CountdownUnits> | undefined,
): CountdownUnits {
  const stableOverrides = useShallowStable(overrides);

  return useMemo<CountdownUnits>(
    () => ({ ...defaults, ...stableOverrides }),
    [defaults, stableOverrides],
  );
}

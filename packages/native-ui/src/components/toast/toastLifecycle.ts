import { useEffect, useState } from 'react';
import type { ToastTokens } from '../../tokens/components';
import { announceOnIOS } from '../../utils/announce';
import { PausableTimer } from '../../utils/PausableTimer';
import { toastStore } from './toastStore';
import type { ActiveToast } from './types';

export interface DismissRules {
  defaultDuration: number;
  tokens: ToastTokens;
  isScreenReaderEnabled: boolean;
}

/**
 * With a screen reader running a toast stays longer, or for good when it has an
 * action, so both can be reached.
 */
export function resolveDismissDelay(active: ActiveToast, rules: DismissRules): number | null {
  const { defaultDuration, tokens, isScreenReaderEnabled } = rules;
  const duration = active.duration ?? defaultDuration;

  if (duration <= 0) {
    return null;
  }

  if (!isScreenReaderEnabled) {
    return duration;
  }

  if (active.actionLabel && tokens.stickyActionsWithScreenReader) {
    return null;
  }

  return duration * tokens.screenReaderDurationMultiplier;
}

function useAutoDismiss(toast: ActiveToast, delay: number | null, isPaused: boolean): void {
  const [timer] = useState(() => new PausableTimer());

  useEffect(() => {
    if (toast.isLeaving || delay === null) {
      return undefined;
    }

    timer.start(() => toastStore.dismiss(toast.id), delay);

    return timer.stop;
  }, [timer, toast, delay]);

  /* Runs after the effect above, so a toast that changes while the timer waits keeps waiting. */
  useEffect(() => {
    if (isPaused) {
      timer.pause();

      return;
    }

    timer.resume();
  }, [timer, toast, delay, isPaused]);
}

/** Nothing else would ever take away a toast that has no end and no name. */
function useGiveWay(toast: ActiveToast, isEndless: boolean, hasNewer: boolean): void {
  const givesWay = isEndless && hasNewer && !toast.hasOwnId && !toast.isLeaving;

  useEffect(() => {
    if (givesWay) {
      toastStore.dismiss(toast.id);
    }
  }, [givesWay, toast.id]);
}

function useRemoval({ id, isLeaving }: ActiveToast, exitMs: number): void {
  useEffect(() => {
    if (!isLeaving) {
      return undefined;
    }

    if (exitMs <= 0) {
      toastStore.remove(id);

      return undefined;
    }

    const timer = setTimeout(() => toastStore.remove(id), exitMs);

    return () => clearTimeout(timer);
  }, [id, isLeaving, exitMs]);
}

function useAnnouncement({ message, description, announce }: ActiveToast): void {
  useEffect(() => {
    if (announce !== false) {
      announceOnIOS([message, description].filter(Boolean).join('. '));
    }
  }, [message, description, announce]);
}

export interface ToastLifecycle {
  rules: DismissRules;
  isPaused: boolean;
  /** Whether a newer toast stands in front of this one. */
  hasNewer: boolean;
  exitMs: number;
}

export function useToastLifecycle(toast: ActiveToast, lifecycle: ToastLifecycle): void {
  const delay = resolveDismissDelay(toast, lifecycle.rules);

  useAutoDismiss(toast, delay, lifecycle.isPaused);
  useGiveWay(toast, delay === null, lifecycle.hasNewer);
  useRemoval(toast, lifecycle.exitMs);
  useAnnouncement(toast);
}

import { useEffect, useSyncExternalStore } from 'react';
import { useScreenReaderEnabled } from '../../hooks/useScreenReaderEnabled';
import { useTheme } from '../../theme';
import type { ToastTokens } from '../../tokens/components';
import { announceOnIOS } from '../../utils/announce';
import { toastStore } from './toastStore';
import type { ActiveToast } from './types';

function useActiveToast(): ActiveToast | null {
  return useSyncExternalStore(toastStore.subscribe, toastStore.getSnapshot, toastStore.getSnapshot);
}

interface DismissRules {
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

function useAutoDismiss(active: ActiveToast | null, delay: number | null): void {
  useEffect(() => {
    if (active === null || delay === null) {
      return;
    }

    const timer = setTimeout(toastStore.hide, delay);

    return () => clearTimeout(timer);
  }, [active, delay]);
}

function useAnnouncement(active: ActiveToast | null): void {
  useEffect(() => {
    if (active === null || active.announce === false) {
      return;
    }

    announceOnIOS(active.message);
  }, [active]);
}

export function useToastLifecycle(defaultDuration: number | undefined): ActiveToast | null {
  const active = useActiveToast();
  const tokens = useTheme().components.toast;
  const rules: DismissRules = {
    defaultDuration: defaultDuration ?? tokens.durationMs,
    tokens,
    isScreenReaderEnabled: useScreenReaderEnabled(),
  };
  const delay = active && resolveDismissDelay(active, rules);

  useAutoDismiss(active, delay);
  useAnnouncement(active);
  useEffect(() => toastStore.registerRoot(), []);

  return active;
}

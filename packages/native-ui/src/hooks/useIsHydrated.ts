import { useSyncExternalStore } from 'react';

const stopListening = () => undefined;

const listenToNothing = () => stopListening;

export function useIsHydrated(): boolean {
  return useSyncExternalStore(
    listenToNothing,
    () => true,
    () => false,
  );
}

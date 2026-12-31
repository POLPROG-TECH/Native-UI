import { useEffect, useLayoutEffect, useRef } from 'react';
import { BackHandler } from 'react-native';
import { isAndroid } from '../../shared/platform';

/** The handler added last runs first, so an open editor goes back before the screen under it. */
export function useAndroidBack(onBack: (() => void) | null) {
  const latest = useRef(onBack);
  const isActive = onBack !== null;

  /* Part of the commit: the button can be pressed before a passive effect runs. */
  useLayoutEffect(() => {
    latest.current = onBack;
  });

  useEffect(() => {
    if (!isActive || !isAndroid) {
      return undefined;
    }

    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      latest.current?.();

      return true;
    });

    return () => subscription.remove();
  }, [isActive]);
}

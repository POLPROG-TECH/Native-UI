import { useEffect, useState } from 'react';
import { useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import { isAndroid } from '../../utils/platform';

/** A window that never gets as high as the screen of the app still opens. */
const LONGEST_WAIT_MS = 100;

/** Sizes in points come from whole pixels, so two equal ones may differ a little. */
const ROUNDING = 1;

/**
 * Android first lays a dialog out as if the system bars took their space, and a
 * moment later in its real window. Whatever moves from the first layout jumps.
 */
export function useSettledWindow() {
  const { height: screenHeight } = useWindowDimensions();
  const [isReady, setReady] = useState(() => !isAndroid());

  useEffect(() => {
    if (isReady) {
      return undefined;
    }

    const timer = setTimeout(() => setReady(true), LONGEST_WAIT_MS);

    return () => clearTimeout(timer);
  }, [isReady]);

  const handleLayout = ({ nativeEvent }: LayoutChangeEvent) => {
    if (nativeEvent.layout.height >= screenHeight - ROUNDING) {
      setReady(true);
    }
  };

  return { isReady, handleLayout };
}

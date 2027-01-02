import { useEffect } from 'react';
import { Linking } from 'react-native';
import { componentOfLink } from './componentLink';

/** @param onOpen Has to keep its identity between renders, or the first link opens again. */
export function useComponentLink(onOpen: (component: string) => void) {
  useEffect(() => {
    let isListening = true;
    const open = (url: string | null | undefined) => {
      const component = componentOfLink(url);

      if (component !== null && isListening) {
        onOpen(component);
      }
    };

    const subscription = Linking.addEventListener('url', ({ url }) => open(url));

    void Linking.getInitialURL().then(open);

    return () => {
      isListening = false;
      subscription.remove();
    };
  }, [onOpen]);
}

import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

const ACTIVE = 'active';

/** Whether the user can see the app. A hidden browser tab counts as the background. */
export function useAppActive(): boolean {
  const [isActive, setActive] = useState(true);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) =>
      setActive(state === ACTIVE),
    );

    return () => subscription.remove();
  }, []);

  return isActive;
}

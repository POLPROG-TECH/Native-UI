import { useAnimatedStyle } from 'react-native-reanimated';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';
import { useDialogReady } from './DialogWindow';
import { useDialogOpen } from './useDialogOpen';

/** The dialog rises and grows a little while it fades in. */
export function useDialogScale() {
  const { enterScale, enterShift, enterDurationMs, exitDurationMs } = useTheme().components.modal;
  const isOpen = useDialogOpen();
  const isReady = useDialogReady();
  const arrival = useTransition(isOpen && isReady ? 1 : 0, {
    durationMs: isOpen ? enterDurationMs : exitDurationMs,
    spring: isOpen ? MOTION_KIND.surface : undefined,
    from: 0,
  });

  return useAnimatedStyle(
    () => ({
      transform: [
        { translateY: enterShift * (1 - arrival.get()) },
        { scale: enterScale + (1 - enterScale) * arrival.get() },
      ],
    }),
    [arrival, enterScale, enterShift],
  );
}

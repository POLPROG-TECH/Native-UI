import { createContext, useContext, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { GestureRoot } from '../../gestures/DragArea';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { useDialogOpen } from './useDialogOpen';
import { useFocusReturn } from './useFocusReturn';
import { useSettledWindow } from './useSettledWindow';

const DialogReadyContext = createContext(true);

/** `false` until the window of the dialog has its size. Nothing should move before that. */
export function useDialogReady(): boolean {
  return useContext(DialogReadyContext);
}

export interface DialogWindowProps {
  /**
   * For Android and the browser, whose own fade of a `Modal` has a fixed time and
   * starts so slowly on the way out that the dialog seems to ignore the tap.
   */
  fades: boolean;
  children: ReactNode;
}

export function DialogWindow({ fades, children }: DialogWindowProps) {
  const { isReady, handleLayout } = useSettledWindow();
  const fadeStyle = useFade(isReady);

  useFocusReturn();

  return (
    <DialogReadyContext.Provider value={isReady}>
      <GestureRoot>
        <Animated.View style={[styles.window, fades && fadeStyle]} onLayout={handleLayout}>
          {children}
        </Animated.View>
      </GestureRoot>
    </DialogReadyContext.Provider>
  );
}

function useFade(isReady: boolean) {
  const { enterDurationMs, exitDurationMs } = useTheme().components.modal;
  const isOpen = useDialogOpen();
  const opacity = useTransition(isOpen && isReady ? 1 : 0, {
    durationMs: isOpen ? enterDurationMs : exitDurationMs,
    from: 0,
  });

  return useAnimatedStyle(() => ({ opacity: opacity.get() }), [opacity]);
}

const styles = StyleSheet.create({
  window: {
    flex: 1,
  },
});

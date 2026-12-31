import { useMemo, type RefObject } from 'react';
import { PanResponder, type GestureResponderHandlers } from 'react-native';
import { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useLatestRef } from '../../hooks/useLatestRef';
import type { BottomSheetTokens } from '../../tokens/components';
import { clampSheetDrag, shouldDismissSheet } from './sheetGesture';

interface SheetDragOptions {
  enabled: boolean;
  tokens: BottomSheetTokens;
  onDismiss: () => void;
  springBackMs?: number;
}

interface SheetDragHandlerOptions {
  tokens: BottomSheetTokens;
  latestDismiss: RefObject<() => void>;
  springBackMs: number;
  move: (offset: number) => void;
}

function createHandlers(options: SheetDragHandlerOptions): GestureResponderHandlers {
  const { tokens, latestDismiss, springBackMs, move } = options;
  const springBack = () => move(withTiming(0, { duration: springBackMs }));

  return PanResponder.create({
    onMoveShouldSetPanResponder: (_event, gesture) => Math.abs(gesture.dy) > Math.abs(gesture.dx),
    onPanResponderMove: (_event, gesture) => move(clampSheetDrag(gesture.dy)),
    onPanResponderRelease: (_event, gesture) => {
      if (shouldDismissSheet(gesture.dy, gesture.vy, tokens)) {
        latestDismiss.current();
      }

      springBack();
    },
    onPanResponderTerminate: springBack,
  }).panHandlers;
}

/**
 * The newest `onDismiss` is read from a ref: rebuilding the responder in the
 * middle of a drag would drop the gesture.
 */
export function useSheetDrag({ enabled, tokens, onDismiss, ...options }: SheetDragOptions) {
  const springBackMs = options.springBackMs ?? tokens.exitDurationMs;
  const translateY = useSharedValue(0);
  const latestDismiss = useLatestRef(onDismiss);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.get() }],
  }));
  const panHandlers = useMemo(() => {
    if (!enabled) {
      return undefined;
    }

    const move = (offset: number) => translateY.set(offset);

    return createHandlers({ tokens, latestDismiss, springBackMs, move });
  }, [enabled, tokens, springBackMs, translateY, latestDismiss]);

  return { animatedStyle, panHandlers };
}

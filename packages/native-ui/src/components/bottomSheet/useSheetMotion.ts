import { useCallback } from 'react';
import { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';
import { getHaptics, type HapticsInterface } from '../../utils/haptics';
import { useDialogReady } from '../dialog/DialogWindow';
import { useDialogOpen } from '../dialog/useDialogOpen';
import type { SheetSnapSurface, SheetSurface } from './sheetSurface';
import { resolveSheetDurations } from './sheetTokens';
import { fullHeightOf, lowestRestOf } from './snapPoints';
import { useSheetDrag, type SheetDrag } from './useSheetDrag';
import { useSnapState, type SnapProps, type SnapState } from './useSnapState';

const FULL = 100;

export interface SheetMotionOptions extends SnapProps {
  isDismissable: boolean;
  isSwipeable: boolean;
  haptic: keyof HapticsInterface | false;
  backgroundColor: string;
  onDismiss: () => void;
}

function useHidden(): SharedValue<number> {
  const { enterMs, exitMs } = resolveSheetDurations(useTheme());
  const isOpen = useDialogOpen();
  const isReady = useDialogReady();

  const pace = isOpen
    ? { durationMs: enterMs, spring: MOTION_KIND.surface }
    : { durationMs: exitMs };

  return useTransition(isOpen && isReady ? 0 : 1, { ...pace, curve: 'sheet', from: 1 });
}

function useSheetStyles(drag: SheetDrag, { heights }: SnapState) {
  const hidden = useHidden();
  const { offset, sheetHeight } = drag;
  const panelStyle = useAnimatedStyle(
    () => ({
      opacity: hidden.get() === 1 ? 0 : 1,
      transform: [{ translateY: offset.get() }, { translateY: `${hidden.get() * FULL}%` as const }],
    }),
    [offset, hidden],
  );
  /* Tied to the panel, so it also fades with the finger. */
  const backdropStyle = useAnimatedStyle(() => {
    const rest = lowestRestOf(heights, sheetHeight.get());
    const dragged = Math.max(0, offset.get() - rest) / Math.max(1, sheetHeight.get() - rest);

    return { opacity: Math.min(1, 1 - hidden.get()) * (1 - Math.min(1, dragged)) };
  }, [offset, sheetHeight, hidden, heights]);

  return { panelStyle, backdropStyle };
}

function hiddenHeightOf({ heights, index }: SnapState): number {
  const fullHeight = fullHeightOf(heights);

  return fullHeight - (heights?.[index] ?? fullHeight);
}

function useSnapSurface(
  { offset, sheetHeight }: SheetDrag,
  snap: SnapState,
): SheetSnapSurface | undefined {
  const { resizeSheet } = useTheme().labels;
  const { heights } = snap;
  const footerStyle = useAnimatedStyle(
    () => ({
      transform: [
        {
          translateY: -Math.min(
            Math.max(0, offset.get()),
            lowestRestOf(heights, sheetHeight.get()),
          ),
        },
      ],
    }),
    [offset, heights, sheetHeight],
  );

  if (!heights) {
    return undefined;
  }

  return {
    footerStyle,
    hiddenHeight: hiddenHeightOf(snap),
    resize: heights.length > 1 ? { label: resizeSheet, onPress: snap.next } : undefined,
  };
}

function useIsAtTop({ offset }: SheetDrag) {
  return useCallback(() => {
    'worklet';

    return offset.get() < 1;
  }, [offset]);
}

export function useSheetMotion(options: SheetMotionOptions) {
  const { isDismissable, isSwipeable, haptic, onDismiss } = options;
  const snap = useSnapState(options);
  const canDismiss = isDismissable && isSwipeable;
  const drag = useSheetDrag({
    isEnabled: canDismiss || (isSwipeable && snap.heights !== undefined),
    canDismiss,
    snap,
    onDismiss,
    onFeedback: () => haptic && getHaptics()[haptic](),
    ...resolveSheetDurations(useTheme()),
  });
  const surface: SheetSurface = {
    plan: drag.plan,
    grip: drag.grip,
    isAtTop: useIsAtTop(drag),
    backgroundColor: options.backgroundColor,
    snap: useSnapSurface(drag, snap),
  };

  return {
    surface,
    fullHeight: snap.heights && fullHeightOf(snap.heights),
    measure: drag.measure,
    ...useSheetStyles(drag, snap),
  };
}

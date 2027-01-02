import { useMemo } from 'react';
import { PanResponder, type GestureResponderHandlers } from 'react-native';
import { isTap } from '../../gestures/dragMath';
import type { DragPlan } from '../../gestures/types';
import { useLatestRef } from '../../hooks/useLatestRef';

/**
 * Taps stay with React Native, because its buttons take a touch before the views
 * around them. A tap gesture would also fire for a button inside the area. The
 * touch must not be locked for React Native: Android then cancels the drag.
 */
export function useTapResponder<Message>(
  plan: DragPlan<Message>,
): GestureResponderHandlers | undefined {
  const latest = useLatestRef(plan);
  const isTappable = plan.onTap !== undefined && plan.isEnabled !== false;
  const handlers = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onShouldBlockNativeResponder: () => false,
        onPanResponderRelease: ({ nativeEvent }, gesture) => {
          if (isTap(gesture)) {
            latest.current.onTap?.({ x: nativeEvent.locationX });
          }
        },
      }).panHandlers,
    [latest],
  );

  return isTappable ? handlers : undefined;
}

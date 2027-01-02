import { useCallback } from 'react';
import { scheduleOnRN } from 'react-native-worklets';
import type { DragPlan, Tell } from '../../gestures/types';
import { useLatestRef } from '../../hooks/useLatestRef';

/** @returns A worklet that hands a message over to React. */
export function useTell<Message>(plan: DragPlan<Message>): Tell<Message> {
  const latest = useLatestRef(plan);
  const receive = useCallback((message: Message) => latest.current.onMessage(message), [latest]);

  return useCallback(
    (message: Message) => {
      'worklet';

      scheduleOnRN(receive, message);
    },
    [receive],
  );
}

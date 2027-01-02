import type { ViewProps } from 'react-native';
import { usePanGesture } from 'react-native-gesture-handler';
import { useSharedValue, type SharedValue } from 'react-native-reanimated';
import type { DragPlan, Tell } from '../../gestures/types';
import { moveOf, offsetsOf, type PanEnd, type PanEvent, type PanOrigin } from './panConfig';
import { useTell } from './useTell';

/** Where the drag began, `null` while the finger only rests. */
type Origin = SharedValue<PanOrigin | null>;

function startHandlers<Message>(
  { onTouch }: DragPlan<Message>,
  origin: Origin,
  tell: Tell<Message>,
) {
  return {
    onBegin: () => {
      'worklet';

      origin.set(null);
      onTouch?.(tell);
    },
    onActivate: ({ translationX, translationY }: PanEvent) => {
      'worklet';

      origin.set({ x: translationX, y: translationY });
    },
  };
}

function endHandlers<Message>(plan: DragPlan<Message>, origin: Origin, tell: Tell<Message>) {
  const { onRelease, onCancel } = plan;

  return {
    onDeactivate: (event: PanEnd) => {
      'worklet';

      const start = origin.get();

      if (start && !event.canceled) {
        onRelease(moveOf(event, start), tell);
      } else {
        onCancel(tell);
      }
    },
    /** Comes after `onDeactivate`, and alone when the drag never began. */
    onFinalize: () => {
      'worklet';

      if (!origin.get()) {
        onCancel(tell);
      }

      origin.set(null);
    },
  };
}

interface TouchArea<Message> {
  plan: DragPlan<Message>;
  hitSlop: ViewProps['hitSlop'];
}

function gestureOptions<Message>(
  { plan, hitSlop }: TouchArea<Message>,
  origin: Origin,
  tell: Tell<Message>,
) {
  const { onMove } = plan;

  return {
    ...offsetsOf(plan.axis, plan.slop),
    ...startHandlers(plan, origin, tell),
    ...endHandlers(plan, origin, tell),
    enabled: plan.isEnabled ?? true,
    maxPointers: 1,
    hitSlop,
    onUpdate: (event: PanEvent) => {
      'worklet';

      const start = origin.get();

      if (start) {
        onMove(moveOf(event, start), tell);
      }
    },
  };
}

/** The options come from a function: the plugin of Worklets refuses a spread in the call. */
export function usePlanGesture<Message>(plan: DragPlan<Message>, hitSlop?: ViewProps['hitSlop']) {
  const tell = useTell(plan);
  const origin = useSharedValue<PanOrigin | null>(null);

  return usePanGesture(gestureOptions({ plan, hitSlop }, origin, tell));
}

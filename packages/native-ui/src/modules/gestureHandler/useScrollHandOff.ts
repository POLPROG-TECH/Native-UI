import { usePanGesture } from 'react-native-gesture-handler';
import { useSharedValue, type SharedValue } from 'react-native-reanimated';
import type { DragPlan, Tell } from '../../gestures/types';
import { moveOf, offsetsOf, type PanEnd, type PanEvent, type PanOrigin } from './panConfig';
import { useScrollHold, type ScrollHold } from './useScrollHold';
import { useTell } from './useTell';

interface HandOff<Message> {
  plan: DragPlan<Message>;
  tell: Tell<Message>;
  /** A worklet: whether the surface is as far up as it goes. */
  isAtTop: () => boolean;
  content: ScrollHold;
  /** Where the finger took the surface, `null` while it scrolls the content. */
  origin: SharedValue<PanOrigin | null>;
}

function createTake<Message>({ plan, tell, isAtTop, content, origin }: HandOff<Message>) {
  const { onTouch } = plan;
  const { offset, hold } = content;

  return (event: PanEvent) => {
    'worklet';

    const wantsSurface = !isAtTop() || (offset.get() <= 0 && event.velocityY > 0);

    if (wantsSurface) {
      origin.set({ x: event.translationX, y: event.translationY });
      hold();
      onTouch?.(tell);
    }
  };
}

function createMove<Message>({ plan, tell, isAtTop, content, origin }: HandOff<Message>) {
  const { onMove, onRelease } = plan;
  const { release } = content;

  return (event: PanEvent, start: PanOrigin) => {
    'worklet';

    const move = moveOf(event, start);

    onMove(move, tell);

    if (isAtTop() && event.velocityY < 0) {
      onRelease({ ...move, velocityY: 0 }, tell);
      origin.set(null);
      release();
    }
  };
}

function createFinish<Message>({ plan, tell, content, origin }: HandOff<Message>) {
  const { onRelease, onCancel } = plan;
  const { releaseAfterFling } = content;

  return (event: PanEnd) => {
    'worklet';

    const start = origin.get();

    if (!start) {
      return;
    }

    releaseAfterFling();

    if (event.canceled) {
      onCancel(tell);
    } else {
      onRelease(moveOf(event, start), tell);
    }
  };
}

function gestureOptions<Message>(handOff: HandOff<Message>) {
  const { plan, origin, content } = handOff;
  const { release } = content;
  const take = createTake(handOff);
  const move = createMove(handOff);

  return {
    ...offsetsOf(plan.axis, plan.slop),
    enabled: plan.isEnabled ?? true,
    onBegin: () => {
      'worklet';

      origin.set(null);
      release();
    },
    onUpdate: (event: PanEvent) => {
      'worklet';

      const start = origin.get();

      if (start) {
        move(event, start);
      } else {
        take(event);
      }
    },
    onDeactivate: createFinish(handOff),
  };
}

/**
 * One finger drives two things. It moves the surface while that is not all the way
 * up, or when it goes down and the content stands at its start, and it scrolls the
 * content the rest of the time.
 */
export function useScrollHandOff<Message>(plan: DragPlan<Message>, isAtTop: () => boolean) {
  const content = useScrollHold();
  const origin = useSharedValue<PanOrigin | null>(null);
  const tell = useTell(plan);
  const gesture = usePanGesture(gestureOptions({ plan, tell, isAtTop, content, origin }));

  return { gesture, scrollRef: content.scrollRef };
}

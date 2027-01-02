import { useImperativeHandle, type ComponentRef } from 'react';
import { ScrollView } from 'react-native';
import {
  GestureDetector,
  useNativeGesture,
  useSimultaneousGestures,
} from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import type { DragPlan, DragScrollAreaProps } from '../../gestures/types';
import { useScrollHandOff } from './useScrollHandOff';

type ScrollRef = ComponentRef<typeof ScrollView> | null;

/** There the surface takes the drag over. */
const STOPS_AT_EDGES = { bounces: false, overScrollMode: 'never' } as const;

interface PlannedScrollProps<Message> extends DragScrollAreaProps<Message> {
  plan: DragPlan<Message>;
}

function PlannedScroll<Message>({ plan, isAtTop, ref, ...scroll }: PlannedScrollProps<Message>) {
  const { gesture, scrollRef } = useScrollHandOff(plan, isAtTop);
  const nativeScroll = useNativeGesture();
  const both = useSimultaneousGestures(gesture, nativeScroll);

  useImperativeHandle<ScrollRef, ScrollRef>(ref, () => scrollRef.current);

  return (
    <GestureDetector gesture={both}>
      <Animated.ScrollView
        scrollEventThrottle={1}
        {...scroll}
        {...(plan.isEnabled !== false && STOPS_AT_EDGES)}
        ref={scrollRef}
      />
    </GestureDetector>
  );
}

export function HandlerScrollArea<Message>(props: DragScrollAreaProps<Message>) {
  const { plan, isAtTop: _isAtTop, ...scroll } = props;

  return plan ? <PlannedScroll {...props} plan={plan} /> : <ScrollView {...scroll} />;
}

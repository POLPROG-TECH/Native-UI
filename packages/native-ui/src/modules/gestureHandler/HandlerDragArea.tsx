import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import type { DragAreaProps, DragPlan } from '../../gestures/types';
import { usePlanGesture } from './usePlanGesture';
import { useTapResponder } from './useTapResponder';

interface PlannedAreaProps<Message> extends DragAreaProps<Message> {
  plan: DragPlan<Message>;
}

function PlannedArea<Message>({ plan, ...view }: PlannedAreaProps<Message>) {
  const gesture = usePlanGesture(plan, view.hitSlop);
  const tapHandlers = useTapResponder(plan);

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View {...view} {...tapHandlers} />
    </GestureDetector>
  );
}

export function HandlerDragArea<Message>({ plan, ...view }: DragAreaProps<Message>) {
  return plan ? <PlannedArea {...view} plan={plan} /> : <Animated.View {...view} />;
}

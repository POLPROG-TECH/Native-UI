import { useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { ScrollView } from 'react-native';
import Animated from 'react-native-reanimated';
import type { ViewRef } from '../utils/measureView';
import { ResponderDrag } from './ResponderDrag';
import type { DragAreaProps, DragPlan, DragScrollAreaProps, GestureEngine } from './types';

function useResponderDrag<Message>(plan: DragPlan<Message>): ResponderDrag<Message> {
  const [drag] = useState(() => new ResponderDrag(plan));

  useLayoutEffect(() => drag.configure(plan));

  return drag;
}

interface PlannedAreaProps<Message> extends DragAreaProps<Message> {
  plan: DragPlan<Message>;
}

function PlannedArea<Message>({ plan, ref, ...view }: PlannedAreaProps<Message>) {
  const drag = useResponderDrag(plan);
  const area = useRef<ViewRef>(null);

  useImperativeHandle<ViewRef | null, ViewRef | null>(ref, () => area.current);
  useLayoutEffect(() => drag.attach(area.current), [drag]);

  return <Animated.View {...view} {...drag.panHandlers} ref={area} />;
}

function ResponderDragArea<Message>({ plan, ...view }: DragAreaProps<Message>) {
  return plan ? <PlannedArea {...view} plan={plan} /> : <Animated.View {...view} />;
}

/** JavaScript cannot take a touch back from a scroll view, so here the content only scrolls. */
function ResponderScrollArea<Message>(props: DragScrollAreaProps<Message>) {
  const { plan: _plan, isAtTop: _isAtTop, ...scroll } = props;

  return <ScrollView {...scroll} />;
}

/** Follows the finger from the JavaScript thread, with nothing but React Native. */
export const responderEngine: GestureEngine = {
  Root: ({ children }) => <>{children}</>,
  DragArea: ResponderDragArea,
  DragScrollArea: ResponderScrollArea,
};

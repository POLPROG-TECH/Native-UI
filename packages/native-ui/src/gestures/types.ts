import type { ComponentRef, ReactElement, ReactNode, Ref } from 'react';
import type { ScrollView, ScrollViewProps, ViewProps } from 'react-native';
import type { AnimatedProps } from 'react-native-reanimated';
import { DRAG_AXIS, type DragAxis } from '../utils/dragAxis';
import type { ViewRef } from '../utils/measureView';

export { DRAG_AXIS, type DragAxis };

export interface DragPoint {
  /** Points from the left edge of the area to the finger. */
  x: number;
}

export interface DragMove extends DragPoint {
  /** Points the finger has moved since the drag began. */
  translationX: number;
  translationY: number;
  /** Points per second. */
  velocityX: number;
  velocityY: number;
}

export type Tell<Message> = (message: Message) => void;

/**
 * What a drag does. The handlers with a `tell` have to be worklets: an engine may
 * run them on the UI thread, where they reach React only through `tell`.
 */
export interface DragPlan<Message> {
  axis: DragAxis;
  /** @default true */
  isEnabled?: boolean;
  /**
   * Takes the touch before it moves. For areas in a native dialog, which gives a
   * touch away for good when nobody asks for it at its start.
   */
  claimsTouch?: boolean;
  /**
   * Points a finger has to move before the drag begins. With `gestureHandler` never
   * less than `DRAG_SLOP`, or a scroll view around the area would get no touch.
   * @default DRAG_SLOP
   */
  slop?: number;
  onTouch?: (tell: Tell<Message>) => void;
  onMove: (move: DragMove, tell: Tell<Message>) => void;
  onRelease: (move: DragMove, tell: Tell<Message>) => void;
  /** The touch ended without a release: a tap, a scroll that took over, or the system. */
  onCancel: (tell: Tell<Message>) => void;
  /** Runs in React. */
  onMessage: (message: Message) => void;
  /** Runs in React, after `onCancel`, when the finger lifts where it came down. */
  onTap?: (point: DragPoint) => void;
}

export interface DragAreaProps<Message> extends Omit<AnimatedProps<ViewProps>, 'hitSlop'> {
  /** Without a plan the area is a plain view. */
  plan: DragPlan<Message> | undefined;
  hitSlop?: ViewProps['hitSlop'];
  ref?: Ref<ViewRef>;
  children?: ReactNode;
}

export interface DragScrollAreaProps<Message> extends ScrollViewProps {
  /** Moves the surface around the content while the content itself stands at its start. */
  plan: DragPlan<Message> | undefined;
  /** A worklet: whether the surface is as far up as it goes, so that the content may scroll. */
  isAtTop: () => boolean;
  ref?: Ref<ComponentRef<typeof ScrollView>>;
}

/** Turns touches into calls of a plan. */
export interface GestureEngine {
  /** Around the content of every dialog, which has a window of its own. */
  Root: (props: { children: ReactNode }) => ReactElement;
  DragArea: <Message>(props: DragAreaProps<Message>) => ReactElement;
  DragScrollArea: <Message>(props: DragScrollAreaProps<Message>) => ReactElement;
}

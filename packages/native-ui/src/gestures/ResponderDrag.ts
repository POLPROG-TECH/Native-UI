import {
  PanResponder,
  type GestureResponderEvent,
  type GestureResponderHandlers,
  type PanResponderGestureState,
} from 'react-native';
import { measureInWindow, type ViewRef } from '../utils/measureView';
import { DRAG_SLOP, isDragAlong, isTap, perSecond, withoutSlop } from './dragMath';
import type { DragMove, DragPlan } from './types';

/**
 * Created once and told about the plan of each render, so a re-render never
 * interrupts a drag.
 */
export class ResponderDrag<Message> {
  readonly panHandlers: GestureResponderHandlers;

  private view: ViewRef | null = null;
  /** `null` until it is known where the area is. */
  private touchX: number | null = null;
  /** The finger began on a child, which lost it when the drag began. */
  private isTakenOver = false;
  private isDragging = false;

  constructor(private plan: DragPlan<Message>) {
    this.panHandlers = PanResponder.create({
      onStartShouldSetPanResponder: () => this.claim(),
      onMoveShouldSetPanResponder: (_event, gesture) => this.takeOver(gesture),
      onPanResponderGrant: this.touch,
      onPanResponderMove: (_event, gesture) => this.move(gesture),
      onPanResponderTerminationRequest: () => !this.isDragging,
      onPanResponderRelease: (_event, gesture) => this.release(gesture),
      onPanResponderTerminate: () => this.plan.onCancel(this.tell),
    }).panHandlers;
  }

  readonly configure = (plan: DragPlan<Message>): void => {
    this.plan = plan;
  };

  readonly attach = (view: ViewRef | null): void => {
    this.view = view;
  };

  private readonly tell = (message: Message): void => this.plan.onMessage(message);

  private get isEnabled(): boolean {
    return this.plan.isEnabled !== false;
  }

  private get slop(): number {
    return this.plan.slop ?? DRAG_SLOP;
  }

  private claim(): boolean {
    this.isTakenOver = false;

    return this.isEnabled && this.plan.claimsTouch === true;
  }

  private takeOver(gesture: PanResponderGestureState): boolean {
    this.isTakenOver = this.isEnabled && this.isDrag(gesture);

    return this.isTakenOver;
  }

  private isDrag(gesture: PanResponderGestureState): boolean {
    return isDragAlong(this.plan.axis, gesture, this.slop);
  }

  private readonly touch = ({ nativeEvent }: GestureResponderEvent): void => {
    this.isDragging = this.isTakenOver;
    this.touchX = nativeEvent.locationX;

    if (this.isTakenOver) {
      this.measure(nativeEvent.pageX);
    }

    this.plan.onTouch?.(this.tell);
  };

  /** `locationX` belongs to the child then. */
  private measure(pageX: number): void {
    this.touchX = null;

    if (this.view) {
      measureInWindow(this.view, ({ x }) => {
        this.touchX = pageX - x;
      });
    }
  }

  private move(gesture: PanResponderGestureState): void {
    this.isDragging = this.isDragging || this.isDrag(gesture);

    if (this.isDragging && this.touchX !== null) {
      this.plan.onMove(this.describe(gesture, this.touchX), this.tell);
    }
  }

  private release(gesture: PanResponderGestureState): void {
    const { plan, touchX } = this;

    if (touchX !== null && (this.isDragging || this.isDrag(gesture))) {
      plan.onRelease(this.describe(gesture, touchX), this.tell);

      return;
    }

    plan.onCancel(this.tell);

    if (!this.isTakenOver && isTap(gesture)) {
      plan.onTap?.({ x: touchX ?? 0 });
    }
  }

  private describe({ dx, dy, vx, vy }: PanResponderGestureState, touchX: number): DragMove {
    /* `PanResponder` counts from zero again when it takes a touch over. */
    const slop = this.isTakenOver ? 0 : this.slop;

    return {
      x: touchX + dx,
      translationX: withoutSlop(dx, slop),
      translationY: withoutSlop(dy, slop),
      velocityX: perSecond(vx),
      velocityY: perSecond(vy),
    };
  }
}

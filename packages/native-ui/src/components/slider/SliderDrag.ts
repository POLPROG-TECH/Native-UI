import {
  I18nManager,
  PanResponder,
  type GestureResponderEvent,
  type GestureResponderHandlers,
  type LayoutChangeEvent,
  type PanResponderGestureState,
} from 'react-native';
import { valueAtFraction, type SliderRange } from './sliderMath';

export interface SliderDragOptions {
  value: number;
  range: SliderRange;
  disabled: boolean;
  thumbSize: number;
  onValueChange: (value: number) => void;
  onSlidingComplete: ((value: number) => void) | undefined;
}

function fractionAt(x: number, width: number, thumbSize: number): number {
  const travel = width - thumbSize;

  if (travel <= 0) {
    return 0;
  }

  const fraction = (x - thumbSize / 2) / travel;

  return I18nManager.isRTL ? 1 - fraction : fraction;
}

function isHorizontal(gesture: PanResponderGestureState): boolean {
  return Math.abs(gesture.dx) >= Math.abs(gesture.dy);
}

/**
 * Created once and told about the options of each render, so a re-render never
 * interrupts a drag. A touch changes nothing until the finger moves sideways or
 * lifts, so a vertical swipe scrolls the page without changing the value.
 */
export class SliderDrag {
  readonly panHandlers: GestureResponderHandlers;

  private width = 0;
  private touchStart = 0;
  private isDragging = false;

  constructor(private options: SliderDragOptions) {
    this.panHandlers = PanResponder.create({
      onStartShouldSetPanResponder: () => !this.options.disabled,
      onMoveShouldSetPanResponder: () => !this.options.disabled,
      onPanResponderGrant: this.start,
      onPanResponderMove: this.move,
      onPanResponderTerminationRequest: () => !this.isDragging,
      onPanResponderRelease: this.release,
      onPanResponderTerminate: this.terminate,
    }).panHandlers;
  }

  readonly configure = (options: SliderDragOptions): void => {
    this.options = options;
  };

  readonly handleLayout = (event: LayoutChangeEvent): void => {
    this.width = event.nativeEvent.layout.width;
  };

  private readonly start = (event: GestureResponderEvent): void => {
    this.touchStart = event.nativeEvent.locationX;
    this.isDragging = false;
  };

  private readonly move = (_event: unknown, gesture: PanResponderGestureState): void => {
    this.isDragging = this.isDragging || isHorizontal(gesture);

    if (this.isDragging) {
      this.report(gesture);
    }
  };

  private readonly release = (_event: unknown, gesture: PanResponderGestureState): void => {
    this.report(gesture);
    this.complete(gesture);
  };

  private readonly terminate = (_event: unknown, gesture: PanResponderGestureState): void => {
    if (this.isDragging) {
      this.complete(gesture);
    }
  };

  private valueAt({ dx }: PanResponderGestureState): number {
    const { range, thumbSize } = this.options;

    return valueAtFraction(fractionAt(this.touchStart + dx, this.width, thumbSize), range);
  }

  private report(gesture: PanResponderGestureState): void {
    const next = this.valueAt(gesture);

    if (next !== this.options.value) {
      this.options.onValueChange(next);
    }
  }

  private complete(gesture: PanResponderGestureState): void {
    this.options.onSlidingComplete?.(this.valueAt(gesture));
  }
}

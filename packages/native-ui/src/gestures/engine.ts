import { responderEngine } from './responderEngine';
import type { GestureEngine } from './types';

let engine: GestureEngine = responderEngine;

/**
 * Chooses what follows the finger in `BottomSheet`, `Toast`, `Slider`,
 * `SegmentedControl`, `SwipeableRow` and `ReorderableList`. Call it once, before
 * the first render. Without an engine it goes back to the built-in one, which needs
 * no other package.
 *
 * @example
 * ```ts
 * import { configureGestures } from '@polprog/native-ui';
 * import { gestureHandler } from '@polprog/native-ui/gesture-handler';
 *
 * configureGestures(gestureHandler);
 * ```
 */
export function configureGestures(next: GestureEngine = responderEngine): void {
  engine = next;
}

export function getGestureEngine(): GestureEngine {
  return engine;
}

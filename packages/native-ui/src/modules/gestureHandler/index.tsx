import { GestureHandlerRootView } from 'react-native-gesture-handler';
import type { GestureEngine } from '../../gestures/types';
import { HandlerDragArea } from './HandlerDragArea';
import { HandlerScrollArea } from './HandlerScrollArea';

/**
 * Follows the finger from the UI thread, so that a busy app never holds a drag
 * back, and lets `BottomSheet.ScrollView` hand its drag over to the sheet. Needs
 * `react-native-gesture-handler` and `react-native-worklets` in the app.
 *
 * @example
 * ```ts
 * import { configureGestures } from '@polprog/native-ui';
 * import { gestureHandler } from '@polprog/native-ui/gesture-handler';
 *
 * configureGestures(gestureHandler);
 * ```
 */
export const gestureHandler: GestureEngine = {
  Root: ({ children }) => <GestureHandlerRootView>{children}</GestureHandlerRootView>,
  DragArea: HandlerDragArea,
  DragScrollArea: HandlerScrollArea,
};

export type { GestureEngine };

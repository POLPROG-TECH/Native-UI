import type { TextStyle, ViewStyle } from 'react-native';
import { DRAG_AXIS, type DragAxis } from './dragAxis';
import { isWeb } from './platform';

/** React Native types `userSelect` for text only and has no type for `touch-action`. */
type WebDragSurface = ViewStyle & Pick<TextStyle, 'userSelect'> & { touchAction: string };

const EVERY_WAY: WebDragSurface = { userSelect: 'none', touchAction: 'none' };

/** The page still scrolls when a finger goes up or down over a row. */
const SIDEWAYS: WebDragSurface = { userSelect: 'none', touchAction: 'pan-y' };

/** Without it a browser selects text or scrolls the page during a drag. */
export function dragSurfaceStyle(axis: DragAxis = DRAG_AXIS.vertical): ViewStyle | undefined {
  if (!isWeb()) {
    return undefined;
  }

  return axis === DRAG_AXIS.horizontal ? SIDEWAYS : EVERY_WAY;
}

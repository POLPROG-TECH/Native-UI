import { isWeb } from '../../utils/platform';
import type { AnchorPoint } from '../popover/usePopoverAnchor';

interface WebMouseEvent {
  nativeEvent: { clientX: number; clientY: number };
  preventDefault: () => void;
}

/** The right mouse button, and the menu key of a keyboard. */
export function contextMenuProps(onOpenAt: (point: AnchorPoint) => void) {
  if (!isWeb()) {
    return {};
  }

  const onContextMenu = (event: WebMouseEvent) => {
    const { clientX, clientY } = event.nativeEvent;

    event.preventDefault();
    onOpenAt({ x: clientX, y: clientY });
  };

  return { onContextMenu };
}

import { getWebDocument, type WebDocument, type WebEvent } from '../../utils/webDocument';

const TOUCH_END = 'touchend';
const CONTEXT_MENU = 'contextmenu';

/** The press is over without a click that we would have to stop. */
const PRESS_OVER = ['touchcancel', 'touchstart', 'mouseup'] as const;

function listenUntilRelease(target: WebDocument) {
  const swallow = (event: WebEvent) => {
    event.preventDefault();
    event.stopPropagation();
  };

  /* Not stopped on its way: the held element has to learn that the finger is gone. */
  const onTouchEnd = (event: WebEvent) => {
    event.preventDefault();
    stop();
  };

  function stop() {
    target.removeEventListener(TOUCH_END, onTouchEnd, true);
    target.removeEventListener(CONTEXT_MENU, swallow, true);
    PRESS_OVER.forEach((type) => target.removeEventListener(type, stop, true));
  }

  target.addEventListener(TOUCH_END, onTouchEnd, true);
  target.addEventListener(CONTEXT_MENU, swallow, true);
  PRESS_OVER.forEach((type) => target.addEventListener(type, stop, true));
}

/**
 * A long press opens the menu while the finger is still down. A browser then
 * sends a click, or a `contextmenu`, to whatever lies under the finger by now:
 * the backdrop, which would close the menu again.
 */
export function ignoreRelease(): void {
  const target = getWebDocument();

  if (target) {
    listenUntilRelease(target);
  }
}

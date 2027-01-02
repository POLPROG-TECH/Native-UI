import { useEffect, useState } from 'react';
import { getWebDocument, type WebElement } from '../../utils/webDocument';

/** Where the focus came from: the place right before the dialog first, then the ones before that. */
type FocusTrail = ReadonlyArray<WebElement>;

/** One trail for each dialog on the page, the newest first. */
let openTrails: ReadonlyArray<FocusTrail> = [];

function startTrail(): FocusTrail {
  const focused = getWebDocument()?.activeElement;

  return focused ? [focused, ...(openTrails[0] ?? [])] : [];
}

function isFocusLost(): boolean {
  const page = getWebDocument();

  return page !== null && page.activeElement === page.body;
}

function returnFocus(trail: FocusTrail): void {
  if (isFocusLost()) {
    trail.find(({ isConnected }) => isConnected)?.focus();
  }
}

/**
 * React Native Web gives the focus back to the element that opened the dialog.
 * A row of a menu is gone by then, so the focus goes on to what opened the menu.
 */
export function useFocusReturn(): void {
  const [trail] = useState(startTrail);

  useEffect(() => {
    openTrails = [trail, ...openTrails];

    return () => {
      openTrails = openTrails.filter((open) => open !== trail);
      returnFocus(trail);
    };
  }, [trail]);
}

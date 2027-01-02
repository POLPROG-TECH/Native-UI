import { screen } from '@testing-library/react';
import type { LayoutRectangle } from 'react-native';
import { defined } from './defined';
import { layOut } from './layOut';

interface PlacedCard {
  testID: string;
  /** In the coordinates of the window. */
  trigger: Partial<LayoutRectangle>;
  /** The width of the card and the height of its content. */
  card: { width: number; height: number };
  window?: { width: number; height: number };
}

const PHONE = { width: 375, height: 812 };

/** jsdom has no layout, so `measureInWindow` of a view reads this. */
export function occupy(element: Element, rect: Partial<LayoutRectangle>) {
  const { x = 0, y = 0, width = 0, height = 0 } = rect;

  element.getBoundingClientRect = () => new DOMRect(x, y, width, height);
}

export function frameOf(testID: string): HTMLElement {
  return defined(screen.getByTestId(testID).parentElement, 'the frame around the card');
}

/** Goes through the layout of an open popover in the order a screen would. */
export function placeCard({ testID, trigger, card, window = PHONE }: PlacedCard) {
  const frame = frameOf(testID);

  occupy(screen.getByTestId(`${testID}-trigger`), trigger);
  occupy(frame, window);
  layOut(screen.getByTestId(testID), { width: card.width });
  layOut(screen.getByTestId(`${testID}-content`), { height: card.height });
  layOut(frame, window);
}

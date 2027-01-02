import { act } from '@testing-library/react';
import type { LayoutRectangle } from 'react-native';

interface LaidOutElement extends Element {
  reportLayout: (layout: LayoutRectangle) => void;
}

function canBeLaidOut(element: Element): element is LaidOutElement {
  return 'reportLayout' in element;
}

/** Tells a mocked view its place and size, as the layout of a real screen would. */
export function layOut(element: Element | null | undefined, layout: Partial<LayoutRectangle>) {
  if (!element || !canBeLaidOut(element)) {
    throw new Error('Only a mounted View or Pressable can be laid out');
  }

  act(() => element.reportLayout({ x: 0, y: 0, width: 0, height: 0, ...layout }));
}

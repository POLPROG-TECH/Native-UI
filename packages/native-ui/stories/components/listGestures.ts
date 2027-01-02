import { fireEvent, waitFor, expect } from 'storybook/test';
import { isRightToLeft } from '../../src/utils/rightToLeft';
import { firstPaint, nextFrame } from './firstPaint';

const STEPS = 12;

interface Drag {
  x?: number;
  y?: number;
}

/** Drags with the mouse, one step a frame, as a hand would. */
export async function dragBy(element: Element, { x = 0, y = 0 }: Drag): Promise<void> {
  await firstPaint();

  const box = element.getBoundingClientRect();
  const start = { clientX: box.left + box.width / 2, clientY: box.top + box.height / 2 };
  const pointAt = (step: number) => ({
    buttons: 1,
    clientX: start.clientX + (x * step) / STEPS,
    clientY: start.clientY + (y * step) / STEPS,
  });

  await fireEvent.mouseDown(element, pointAt(0));

  for (let step = 1; step <= STEPS; step += 1) {
    await nextFrame();
    await fireEvent.mouseMove(element, pointAt(step));
  }

  await fireEvent.mouseUp(element, { ...pointAt(STEPS), buttons: 0 });
}

/** The same way for the reader: to the left becomes to the right in a mirrored layout. */
export function alongReading(x: number): number {
  return isRightToLeft() ? -x : x;
}

/** Rows are measured first, and only then a finger can carry them. */
export async function rowsPlaced(list: Element): Promise<void> {
  await waitFor(() => {
    const [row] = list.querySelectorAll('[role="listitem"]');

    expect(row && getComputedStyle(row).position).toBe('absolute');
  });
}

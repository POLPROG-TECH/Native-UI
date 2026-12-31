import type { ReactRenderer } from '@storybook/react';
import type { DecoratorFunction } from 'storybook/internal/types';
import { userEvent, within } from 'storybook/test';
import { PhoneFrame } from './PhoneFrame';

export const inPhone: DecoratorFunction<ReactRenderer> = (Story) => (
  <PhoneFrame>
    <Story />
  </PhoneFrame>
);

/** The simulated server answers after 600 ms; a busy test machine needs more. */
export const ANSWERED = { timeout: 5000 };

/** `Button` ignores a second press for 400 ms, and a test is faster than a finger. */
const DOUBLE_PRESS_GUARD_MS = 450;

export async function pressAgain(button: HTMLElement) {
  await new Promise((resolve) => {
    setTimeout(resolve, DOUBLE_PRESS_GUARD_MS);
  });
  await userEvent.click(button);
}

/** The dialog gets its role when the opening animation ends. */
export async function findDialog(canvasElement: HTMLElement, name: string) {
  return within(await screenOf(canvasElement).findByRole('dialog', { name }, ANSWERED));
}

/** Sheets and dialogs render next to the canvas. */
export function screenOf(canvasElement: HTMLElement) {
  return within(canvasElement.ownerDocument.body);
}

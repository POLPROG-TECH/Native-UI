import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { InputPromptPlayground } from '../examples/InputPrompt/Playground';
import { LongTextsDialogActions } from '../examples/LongTexts/DialogActions';
import { LongTextsLongWords } from '../examples/LongTexts/LongWords';
import { LongTextsNarrowColumn } from '../examples/LongTexts/NarrowColumn';
import { LongTextsPromptActions } from '../examples/LongTexts/PromptActions';
import playgroundSource from '../examples/InputPrompt/Playground.tsx?raw';
import dialogActionsSource from '../examples/LongTexts/DialogActions.tsx?raw';
import longWordsSource from '../examples/LongTexts/LongWords.tsx?raw';
import narrowColumnSource from '../examples/LongTexts/NarrowColumn.tsx?raw';
import promptActionsSource from '../examples/LongTexts/PromptActions.tsx?raw';

const SMALL_PHONE = 'smallPhone';
const SMALL_PHONE_KEYBOARD = 'smallPhoneKeyboard';

const meta: Meta = {
  title: 'Patterns/Long Texts',
  globals: { viewport: { value: SMALL_PHONE } },
  parameters: {
    docs: {
      description: {
        component: [
          'What happens to a text that is longer than the place for it: a translation, a name typed by a user or a large system font.',
          '',
          '- `Button` and `Chip` end the label with an ellipsis, and the icons keep their place. `numberOfLines` gives a button more lines.',
          '- `ListItem` and `SettingsRow` end the value with an ellipsis and keep the start of the title in sight. Put a long text in `subtitle`, which wraps.',
          '- `Stepper` wraps the value between its buttons.',
          '- `Modal.Footer` and `InputPrompt` put buttons that do not fit side by side below each other.',
          '- `InputPrompt` scrolls when it is higher than the space above the keyboard.',
          '- `PinInput` makes its cells narrower, so a long code stays on the screen.',
          '',
          'Text of your own in an `HStack` needs `flexShrink: 1` to wrap. This is how rows work in React Native, and since version 0.22 in React Native Web too.',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const ROUNDING = 1;

function contentSpan(element: HTMLElement): { start: number; end: number } {
  const { left, right } = element.getBoundingClientRect();
  const { paddingLeft, paddingRight } = getComputedStyle(element);

  return {
    start: left + parseFloat(paddingLeft) - ROUNDING,
    end: right - parseFloat(paddingRight) + ROUNDING,
  };
}

function outsideOf(element: HTMLElement): string[] {
  const { start, end } = contentSpan(element);

  return Array.from(element.querySelectorAll('*'))
    .filter((child) => {
      const { left, right } = child.getBoundingClientRect();

      return left < start || right > end;
    })
    .map((child) => child.textContent || child.tagName);
}

function centerOf(element: HTMLElement): [x: number, y: number] {
  const { left, top, width, height } = element.getBoundingClientRect();

  return [left + width / 2, top + height / 2];
}

async function expectNothingOutside(column: HTMLElement) {
  const buttons = within(column).getAllByRole('button');

  await expect([column, ...buttons].flatMap(outsideOf)).toEqual([]);
}

export const NarrowColumn: Story = {
  name: 'Narrow Column',
  render: () => <LongTextsNarrowColumn />,
  parameters: { canvasPadding: 0, docs: { source: { code: narrowColumnSource } } },
  play: async ({ canvasElement }) => {
    const column = await within(canvasElement).findByTestId('narrow-column');
    const title = within(column).getByText('Address');

    await expectNothingOutside(column);
    await expect(title.getBoundingClientRect().width).toBeGreaterThan(0);
  },
};

export const LongWords: Story = {
  name: 'Long Words',
  render: () => <LongTextsLongWords />,
  parameters: { canvasPadding: 0, docs: { source: { code: longWordsSource } } },
  play: async ({ canvasElement }) => {
    await expectNothingOutside(await within(canvasElement).findByTestId('narrow-column'));
  },
};

export const DialogActions: Story = {
  name: 'Dialog Actions',
  render: () => <LongTextsDialogActions />,
  parameters: { docs: { source: { code: dialogActionsSource } } },
  play: async ({ canvasElement }) => {
    await userEvent.click(await within(canvasElement).findByRole('button', { name: /report/i }));

    const dialog = await within(document.body).findByTestId('leave-dialog');
    const keep = within(dialog).getByRole('button', { name: 'Keep editing' });
    const discard = within(dialog).getByRole('button', { name: 'Discard the changes' });

    await waitFor(() => expect(outsideOf(dialog)).toEqual([]));
    await expect(discard.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      keep.getBoundingClientRect().bottom,
    );
  },
};

export const PromptActions: Story = {
  name: 'Prompt Actions',
  render: () => <LongTextsPromptActions />,
  parameters: { docs: { source: { code: promptActionsSource } } },
  play: async ({ canvasElement }) => {
    await userEvent.click(await within(canvasElement).findByRole('button', { name: /report/i }));

    const dialog = await within(document.body).findByRole('dialog');
    const keep = within(dialog).getByRole('button', { name: 'Keep the name it has now' });
    const save = within(dialog).getByRole('button', { name: 'Save the report under the new name' });

    const field = within(dialog).getByRole('textbox').getBoundingClientRect();
    const label = within(save)
      .getByText(/save the report/i)
      .getBoundingClientRect();

    await expect(label.left).toBeGreaterThanOrEqual(field.left - ROUNDING);
    await expect(label.right).toBeLessThanOrEqual(field.right + ROUNDING);
    await expect(label.top).toBeGreaterThanOrEqual(keep.getBoundingClientRect().bottom);
  },
};

export const PromptAboveKeyboard: Story = {
  name: 'Prompt Above The Keyboard',
  render: () => <LongTextsPromptActions />,
  globals: { viewport: { value: SMALL_PHONE_KEYBOARD }, fontSize: 'large' },
  parameters: { docs: { source: { code: promptActionsSource } } },
  play: async ({ canvasElement }) => {
    await userEvent.click(await within(canvasElement).findByRole('button', { name: /report/i }));

    const dialog = await within(document.body).findByRole('dialog');
    const title = within(dialog).getByRole('heading', { name: 'Name of the report' });
    const save = within(dialog).getByRole('button', { name: 'Save the report under the new name' });

    await expect(title.getBoundingClientRect().top).toBeGreaterThan(0);

    save.scrollIntoView();

    await expect(save.getBoundingClientRect().bottom).toBeLessThan(window.innerHeight);
    await expect(document.elementsFromPoint(...centerOf(save))).toContain(save);
  },
};

export const ShortPromptActions: Story = {
  name: 'Short Prompt Actions',
  /* A larger font or a longer language may need two rows. */
  globals: { locale: 'en', fontSize: 'default' },
  render: () => <InputPromptPlayground />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async () => {
    const dialog = await within(document.body).findByRole('dialog');
    const cancel = within(dialog).getByRole('button', { name: 'Cancel' });
    const submit = within(dialog).getByRole('button', { name: 'OK' });

    await expect(submit.getBoundingClientRect().top).toBe(cancel.getBoundingClientRect().top);
  },
};

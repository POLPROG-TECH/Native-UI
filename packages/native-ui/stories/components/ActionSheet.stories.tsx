import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { ActionSheet, type ActionSheetProps } from '../../src/components/ActionSheet';
import { ActionSheetPlayground } from '../examples/ActionSheet/Playground';
import { ActionSheetWithoutCancel } from '../examples/ActionSheet/WithoutCancel';
import playgroundSource from '../examples/ActionSheet/Playground.tsx?raw';
import withoutCancelSource from '../examples/ActionSheet/WithoutCancel.tsx?raw';

const meta: Meta<ActionSheetProps> = {
  title: 'Components/ActionSheet',
  component: ActionSheet,
  parameters: {
    docs: {
      description: {
        component: [
          'Menu of actions for one item, presented as a bottom sheet (share, edit, delete). Choosing an action closes the sheet first and then runs it.',
          '',
          '### Accessibility',
          '- The actions form a `menu` of `menuitem`s; a disabled action is announced as disabled.',
          '- The backdrop, the handle swipe, the hardware back button and the cancel button all dismiss it.',
          '- A destructive action is drawn in the error color and should also say what it does ("Delete invoice").',
          '',
          '### Theming',
          'Row height, paddings, icon size and type variants come from `components.actionSheet`; the sheet itself follows `components.bottomSheet`.',
          '',
          '### Import',
          '```tsx',
          "import { ActionSheet } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj<ActionSheetProps>;

export const Playground: Story = {
  render: () => <ActionSheetPlayground />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);

    await userEvent.click(canvas.getByRole('button', { name: 'Invoice actions' }));
    await userEvent.click(await page.findByRole('menuitem', { name: 'Duplicate' }));

    await expect(canvas.getByText('Last action: duplicate')).toBeVisible();
  },
};

export const WithoutCancel: Story = {
  render: () => <ActionSheetWithoutCancel />,
  parameters: { docs: { source: { code: withoutCancelSource } } },
};

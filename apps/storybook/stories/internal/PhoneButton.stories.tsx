import { expect, waitFor, within } from 'storybook/test';
import preview from '../../.storybook/preview';
import { PhoneButton } from '../../docs/components/phone/PhoneButton';

const meta = preview.meta({
  title: 'Internal/Phone button',
  component: PhoneButton,
  tags: ['!dev', '!autodocs'],
  parameters: {
    layout: 'padded',
    chromatic: { disableSnapshot: true },
  },
});

const LINK = 'nativeui://component/BottomSheet';

export const ShowsTheCodeOnRequest = meta.story({
  args: { name: 'BottomSheet' },
  play: async ({ canvas, step, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'On your phone' });

    await step('GIVEN the page of a component', async () => {
      await step('WHEN its phone button is pressed', async () => {
        await userEvent.click(button);

        const dialog = await canvas.findByRole('dialog', { name: 'BottomSheet on your phone' });

        await step('THEN the code and the link lead to the same screen', async () => {
          await expect(
            await within(dialog).findByRole('img', { name: `QR code with the link ${LINK}` }),
          ).toBeVisible();
          await expect(within(dialog).getByRole('link', { name: /Open the app/ })).toHaveAttribute(
            'href',
            LINK,
          );
        });
      });
      await step('WHEN the dialog is closed', async () => {
        await userEvent.click(canvas.getByRole('button', { name: 'Close' }));

        await step('THEN the focus is back on the button', async () => {
          await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
          await expect(button).toHaveFocus();
        });
      });
    });
  },
});

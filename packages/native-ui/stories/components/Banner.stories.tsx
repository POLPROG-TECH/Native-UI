import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { Banner, type BannerProps } from '../../src/components/Banner';
import { BannerPlayground } from '../examples/Banner/Playground';
import { BannerVariants } from '../examples/Banner/Variants';
import { BannerWithAction } from '../examples/Banner/WithAction';
import { BannerDismissible } from '../examples/Banner/Dismissible';
import playgroundSource from '../examples/Banner/Playground.tsx?raw';
import variantsSource from '../examples/Banner/Variants.tsx?raw';
import withActionSource from '../examples/Banner/WithAction.tsx?raw';
import dismissibleSource from '../examples/Banner/Dismissible.tsx?raw';

const meta: Meta<BannerProps> = {
  title: 'Components/Banner',
  component: Banner,
  args: {
    variant: 'info',
    title: 'Scheduled maintenance',
    message: 'The service will be read-only on Sunday from 02:00 to 04:00.',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['info', 'success', 'warning', 'error'] },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'Inline message that stays in the layout until the app removes it: a status, a warning or an error that belongs to the screen. Use `Toast` for feedback that should leave on its own.',
          '',
          '### Accessibility',
          '- The title and the message are one element with the `alert` role, announced when the banner appears.',
          '- The action and the close button stay separately focusable; the close button is named by `labels.dismiss`.',
          '- The variant is never carried by color alone: each one has its own icon.',
          '',
          '### Theming',
          'Padding, radius, accent width, icon sizes and type variants come from `components.banner` and can be overridden in `NativeUIProvider`.',
          '',
          '### Import',
          '```tsx',
          "import { Banner } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
    guidelines: {
      do: [
        'Keep the message to one or two sentences and put the next step in `action`.',
        'Place the banner next to what it describes (top of the form, top of the list).',
      ],
      dont: [
        'Do not stack several banners: merge them or show the most severe one.',
        'Do not use a banner for transient feedback such as "Saved"; that is a `Toast`.',
      ],
    },
  },
};

export default meta;
type Story = StoryObj<BannerProps>;

export const Playground: Story = {
  render: (args) => <BannerPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const Variants: Story = {
  render: () => <BannerVariants />,
  parameters: { docs: { source: { code: variantsSource } } },
};

export const WithAction: Story = {
  args: {
    variant: 'warning',
    title: 'Offline',
    message: 'Changes will sync when you reconnect.',
  },
  render: (args) => <BannerWithAction {...args} />,
  parameters: { docs: { source: { code: withActionSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: 'Retry now' }));

    await expect(canvas.getByText('Retries: 1')).toBeVisible();
  },
};

export const Dismissible: Story = {
  render: () => <BannerDismissible />,
  parameters: { docs: { source: { code: dismissibleSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByTestId('profile-banner-dismiss'));

    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
  },
};

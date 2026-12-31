import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { Accordion, type AccordionProps } from '../../src/components/Accordion';
import { AccordionPlayground } from '../examples/Accordion/Playground';
import { AccordionSingleOpen } from '../examples/Accordion/SingleOpen';
import { AccordionDisabled } from '../examples/Accordion/Disabled';
import playgroundSource from '../examples/Accordion/Playground.tsx?raw';
import singleOpenSource from '../examples/Accordion/SingleOpen.tsx?raw';
import disabledSource from '../examples/Accordion/Disabled.tsx?raw';

const meta: Meta<AccordionProps> = {
  title: 'Components/Accordion',
  component: Accordion,
  args: {
    title: 'Shipping',
    subtitle: '2 to 4 business days',
  },
  parameters: {
    docs: {
      description: {
        component: [
          'One collapsible section: a header button that shows or hides its content. Stack several to build an accordion.',
          '',
          '### Accessibility',
          '- The header is a `button` that reports `expanded` / `collapsed`; the subtitle is read as its hint.',
          '- Collapsed content is not mounted, so screen readers never land on hidden text.',
          '',
          '### Theming',
          'Header height, paddings, chevron size and type variants come from `components.accordion` and can be overridden in `NativeUIProvider`.',
          '',
          '### Import',
          '```tsx',
          "import { Accordion } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj<AccordionProps>;

const SHIPPING = 'Orders placed before noon ship the same day.';

export const Playground: Story = {
  render: (args) => <AccordionPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const header = canvas.getByRole('button', { name: 'Shipping' });

    await expect(canvas.queryByText(SHIPPING)).not.toBeInTheDocument();

    await expect(header).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(header);

    await expect(header).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByText(SHIPPING)).toBeVisible();
  },
};

export const SingleOpen: Story = {
  render: () => <AccordionSingleOpen />,
  parameters: { docs: { source: { code: singleOpenSource } } },
};

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => <AccordionDisabled {...args} />,
  parameters: { docs: { source: { code: disabledSource } } },
};

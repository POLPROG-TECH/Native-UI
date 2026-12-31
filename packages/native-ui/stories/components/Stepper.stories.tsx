import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { Stepper, type StepperProps } from '../../src/components/Stepper';
import { StepperPlayground } from '../examples/Stepper/Playground';
import { StepperDecimalStep } from '../examples/Stepper/DecimalStep';
import { StepperDisabled } from '../examples/Stepper/Disabled';
import playgroundSource from '../examples/Stepper/Playground.tsx?raw';
import decimalStepSource from '../examples/Stepper/DecimalStep.tsx?raw';
import disabledSource from '../examples/Stepper/Disabled.tsx?raw';

const meta: Meta<StepperProps> = {
  title: 'Components/Stepper',
  component: Stepper,
  parameters: {
    docs: {
      description: {
        component: [
          'Small number input with a decrease and an increase button, for counts the user changes by a few steps (guests, quantity).',
          '',
          '### Accessibility',
          '- Both buttons are named by `labels.decrease` / `labels.increase` and are disabled at their bound.',
          '- The value is a live region labelled with `accessibilityLabel`, so each change is announced ("Guests: 3").',
          '',
          '### Theming',
          'Button size, radius, value width and type variant come from `components.stepper` and can be overridden in `NativeUIProvider`.',
          '',
          '### Import',
          '```tsx',
          "import { Stepper } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj<StepperProps>;

export const Playground: Story = {
  render: () => <StepperPlayground />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const increase = canvas.getByTestId('guests-increase');

    await userEvent.click(increase);
    await userEvent.click(increase);

    await expect(canvas.getByLabelText('Guests: 4')).toBeVisible();
    await expect(increase).toHaveAttribute('aria-disabled', 'true');
  },
};

export const DecimalStep: Story = {
  render: () => <StepperDecimalStep />,
  parameters: { docs: { source: { code: decimalStepSource } } },
};

export const Disabled: Story = {
  render: () => <StepperDisabled />,
  parameters: { docs: { source: { code: disabledSource } } },
};

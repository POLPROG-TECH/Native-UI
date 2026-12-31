import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import type { CheckboxProps } from '../../src/components/Checkbox';
import { Checkbox } from '../../src/components/Checkbox';
import { CheckboxPlayground } from '../examples/Checkbox/Playground';
import { CheckboxChecked } from '../examples/Checkbox/Checked';
import { CheckboxSizes } from '../examples/Checkbox/Sizes';
import { CheckboxDisabled } from '../examples/Checkbox/Disabled';
import { CheckboxWithoutLabel } from '../examples/Checkbox/WithoutLabel';
import { CheckboxFormExample } from '../examples/Checkbox/FormExample';
import { CheckboxKeyboardFocus } from '../examples/Checkbox/KeyboardFocus';
import playgroundSource from '../examples/Checkbox/Playground.tsx?raw';
import checkedSource from '../examples/Checkbox/Checked.tsx?raw';
import sizesSource from '../examples/Checkbox/Sizes.tsx?raw';
import disabledSource from '../examples/Checkbox/Disabled.tsx?raw';
import withoutLabelSource from '../examples/Checkbox/WithoutLabel.tsx?raw';
import formExampleSource from '../examples/Checkbox/FormExample.tsx?raw';
import keyboardFocusSource from '../examples/Checkbox/KeyboardFocus.tsx?raw';

const meta: Meta<CheckboxProps> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: {
    docs: {
      description: {
        component: [
          'Binary selection control with optional label. Shows a checkmark when checked.',
          '',
          '### Accessibility',
          '- `accessibilityRole="checkbox"`',
          '- `accessibilityState.checked` and `accessibilityState.disabled`',
          '- Label used as `accessibilityLabel`',
          '- Keyboard focus (Tab on web, D-pad, hardware keyboards) draws the themed ring from `components.focusRing`; pointer focus does not. Radio, SegmentedControl, BottomTabBar, DatePickerInput, DateRangePickerInput and the SearchBar clear button share the same behaviour',
          '',
          '### Sizes',
          '- `sm`: 18px - compact lists, tables',
          '- `md`: 20px - forms, settings (default)',
          '',
          '### Design tokens',
          '- Checked: `colors.primary` background',
          '- Unchecked: `colors.controlBorder` border',
          '- Border radius: `components.checkbox`, 4px (`sm`) or 5px (`md`)',
          '',
          '### Import',
          '```tsx',
          "import { Checkbox } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    checked: { control: 'boolean', description: 'Checked state' },
    label: { control: 'text', description: 'Label text' },
    disabled: { control: 'boolean' },
    size: { control: 'select', options: ['sm', 'md'] },
    onChange: { action: 'onChange', description: 'Fires with new checked state' },
  },
};

export default meta;
type Story = StoryObj<CheckboxProps>;

export const Playground: Story = {
  args: { checked: false, label: 'I agree to terms', disabled: false, size: 'md', onChange: fn() },
  render: (args) => <CheckboxPlayground key={String(args.checked)} {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox', { name: 'I agree to terms' });
    await expect(checkbox).toBeInTheDocument();
    await userEvent.click(checkbox);
    await expect(args.onChange).toHaveBeenCalledWith(true);
  },
};

export const Checked: Story = {
  render: () => <CheckboxChecked />,
  parameters: { docs: { source: { code: checkedSource } } },
};

export const Sizes: Story = {
  render: () => <CheckboxSizes />,
  parameters: { docs: { source: { code: sizesSource } } },
};

export const Disabled: Story = {
  render: () => <CheckboxDisabled />,
  parameters: { docs: { source: { code: disabledSource } } },
};

export const WithoutLabel: Story = {
  name: 'Without Label',
  render: () => <CheckboxWithoutLabel />,
  parameters: { docs: { source: { code: withoutLabelSource } } },
};

export const FormExample: Story = {
  name: 'Form Checklist',
  render: () => <CheckboxFormExample />,
  parameters: { docs: { source: { code: formExampleSource } } },
};

export const KeyboardFocus: Story = {
  name: 'Keyboard focus',
  parameters: {
    docs: {
      source: { code: keyboardFocusSource },
      description: {
        story:
          'Press Tab to focus each checkbox: the themed focus ring (`components.focusRing`) replaces the browser outline. Clicking with a pointer focuses the control without a ring, matching `:focus-visible`.',
      },
    },
  },
  render: () => <CheckboxKeyboardFocus />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const email = canvas.getByRole('checkbox', { name: 'Email notifications' });
    const push = canvas.getByRole('checkbox', { name: 'Push notifications' });

    await userEvent.tab();
    await expect(email).toHaveFocus();
    await expect(getComputedStyle(email).outlineStyle).toBe('solid');

    await userEvent.click(push);
    await expect(getComputedStyle(push).outlineStyle).not.toBe('solid');
  },
};

import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';
import { DatePickerInput } from '../../src/components/DatePickerInput';
import type { DatePickerInputProps } from '../../src/components/DatePickerInput';
import { DatePickerInputPlayground } from '../examples/DatePickerInput/Playground';
import { DatePickerInputWithValue } from '../examples/DatePickerInput/WithValue';
import { DatePickerInputPlaceholder } from '../examples/DatePickerInput/Placeholder';
import { DatePickerInputClearable } from '../examples/DatePickerInput/Clearable';
import { DatePickerInputDisabled } from '../examples/DatePickerInput/Disabled';
import { DatePickerInputErrorState } from '../examples/DatePickerInput/ErrorState';
import { DatePickerInputDateConstraints } from '../examples/DatePickerInput/DateConstraints';
import { DatePickerInputModes } from '../examples/DatePickerInput/Modes';
import { DatePickerInputControlled } from '../examples/DatePickerInput/Controlled';
import playgroundSource from '../examples/DatePickerInput/Playground.tsx?raw';
import withValueSource from '../examples/DatePickerInput/WithValue.tsx?raw';
import placeholderSource from '../examples/DatePickerInput/Placeholder.tsx?raw';
import clearableSource from '../examples/DatePickerInput/Clearable.tsx?raw';
import disabledSource from '../examples/DatePickerInput/Disabled.tsx?raw';
import errorStateSource from '../examples/DatePickerInput/ErrorState.tsx?raw';
import dateConstraintsSource from '../examples/DatePickerInput/DateConstraints.tsx?raw';
import modesSource from '../examples/DatePickerInput/Modes.tsx?raw';
import controlledSource from '../examples/DatePickerInput/Controlled.tsx?raw';

const meta: Meta<DatePickerInputProps> = {
  title: 'Components/DatePickerInput',
  tags: ['native-only'],
  component: DatePickerInput,
  parameters: {
    docs: {
      description: {
        component: [
          'Cross-platform date/time picker that adapts to iOS and Android native pickers.',
          'Falls back to a read-only text display if `@react-native-community/datetimepicker` is not installed.',
          '',
          '### Modes',
          '- **date** (default): Pick a date → value format `YYYY-MM-DD`',
          '- **time**: Pick a time → value format `HH:MM`',
          '- **datetime**: Pick date then time → value format `YYYY-MM-DDTHH:MM`',
          '',
          '### Features',
          '- Controlled open/close with `isOpen` / `onOpen` / `onClose`',
          '- Clearable selection with `clearable` / `onClear`',
          '- Disabled state with reduced opacity',
          '- Placeholder text when no value is set',
          '- Min/Max date constraints',
          '- Error state with message',
          '- Custom icon support',
          '',
          '### Accessibility',
          '- Trigger row is pressable with proper disabled state',
          '- Error messages shown below the field',
          '- Required indicator `*` in label',
          '',
          '### Design tokens',
          '- Border radius: `borderRadius.md`',
          '- Disabled opacity: `opacity.disabled` (0.5)',
          '- Placeholder color: `colors.textTertiary`',
          '- Error border: `colors.error`',
          '',
          '### Import',
          '```tsx',
          "import { DatePickerInput } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Label displayed above the picker' },
    placeholder: { control: 'text', description: 'Placeholder text when no value selected' },
    mode: {
      control: 'select',
      options: ['date', 'time', 'datetime'],
      description: 'Picker mode',
    },
    disabled: { control: 'boolean', description: 'Disable interaction' },
    clearable: { control: 'boolean', description: 'Show clear button when value is set' },
    required: { control: 'boolean', description: 'Adds * to label' },
    error: { control: 'text', description: 'Error message below field' },
    value: { control: 'text', description: 'Current value (ISO format)' },
    onChange: { action: 'onChange' },
    onClear: { action: 'onClear' },
    onOpen: { action: 'onOpen' },
    onClose: { action: 'onClose' },
  },
};

export default meta;
type Story = StoryObj<DatePickerInputProps>;

export const Playground: Story = {
  args: {
    label: 'Date of Birth',
    placeholder: 'Select a date',
    mode: 'date',
    value: '',
    disabled: false,
    clearable: false,
    required: false,
    error: '',
    onChange: fn(),
  },
  render: (args) => <DatePickerInputPlayground key={String(args.value)} {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const WithValue: Story = {
  name: 'With Value',
  render: () => <DatePickerInputWithValue />,
  parameters: { docs: { source: { code: withValueSource } } },
};

export const Placeholder: Story = {
  name: 'Placeholder',
  render: () => <DatePickerInputPlaceholder />,
  parameters: { docs: { source: { code: placeholderSource } } },
};

export const Clearable: Story = {
  name: 'Clearable',
  render: () => <DatePickerInputClearable />,
  parameters: { docs: { source: { code: clearableSource } } },
};

export const Disabled: Story = {
  name: 'Disabled',
  parameters: {
    docs: { source: { code: disabledSource } },
    a11y: {
      /* WCAG 1.4.3 exempts inactive controls; the dimmed look is intentional. */
      options: { rules: { 'color-contrast': { enabled: false } } },
    },
  },
  render: () => <DatePickerInputDisabled />,
};

export const ErrorState: Story = {
  name: 'Error State',
  render: () => <DatePickerInputErrorState />,
  parameters: { docs: { source: { code: errorStateSource } } },
};

export const DateConstraints: Story = {
  name: 'Min/Max Date Constraints',
  render: () => <DatePickerInputDateConstraints />,
  parameters: { docs: { source: { code: dateConstraintsSource } } },
};

export const Modes: Story = {
  name: 'All Modes',
  render: () => <DatePickerInputModes />,
  parameters: { docs: { source: { code: modesSource } } },
};

export const Controlled: Story = {
  name: 'Controlled Open/Close',
  render: () => <DatePickerInputControlled />,
  parameters: { docs: { source: { code: controlledSource } } },
};

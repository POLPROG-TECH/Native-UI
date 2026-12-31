import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';
import { DateRangePickerInput } from '../../src/components/DateRangePickerInput';
import type { DateRangePickerInputProps } from '../../src/components/DateRangePickerInput';
import { DateRangePickerInputPlayground } from '../examples/DateRangePickerInput/Playground';
import { DateRangePickerInputWithValues } from '../examples/DateRangePickerInput/WithValues';
import { DateRangePickerInputCustomLabels } from '../examples/DateRangePickerInput/CustomLabels';
import { DateRangePickerInputEmptyWithPlaceholders } from '../examples/DateRangePickerInput/EmptyWithPlaceholders';
import { DateRangePickerInputWithErrors } from '../examples/DateRangePickerInput/WithErrors';
import { DateRangePickerInputDisabled } from '../examples/DateRangePickerInput/Disabled';
import { DateRangePickerInputDateConstraints } from '../examples/DateRangePickerInput/DateConstraints';
import { DateRangePickerInputClearable } from '../examples/DateRangePickerInput/Clearable';
import playgroundSource from '../examples/DateRangePickerInput/Playground.tsx?raw';
import withValuesSource from '../examples/DateRangePickerInput/WithValues.tsx?raw';
import customLabelsSource from '../examples/DateRangePickerInput/CustomLabels.tsx?raw';
import emptyWithPlaceholdersSource from '../examples/DateRangePickerInput/EmptyWithPlaceholders.tsx?raw';
import withErrorsSource from '../examples/DateRangePickerInput/WithErrors.tsx?raw';
import disabledSource from '../examples/DateRangePickerInput/Disabled.tsx?raw';
import dateConstraintsSource from '../examples/DateRangePickerInput/DateConstraints.tsx?raw';
import clearableSource from '../examples/DateRangePickerInput/Clearable.tsx?raw';

const meta: Meta<DateRangePickerInputProps> = {
  title: 'Components/DateRangePickerInput',
  tags: ['native-only'],
  component: DateRangePickerInput,
  parameters: {
    docs: {
      description: {
        component: [
          'A date-range input composed of two `DatePickerInput` pickers displayed side-by-side.',
          '',
          'The start date automatically constrains the end picker minimum, and the',
          'end date constrains the start picker maximum - preventing invalid ranges.',
          '',
          '### Features',
          '- Cross-constraint validation between start and end pickers',
          '- Independent error messages for each picker',
          '- Custom labels and placeholders for start/end',
          '- Clearable selection on each picker',
          '- Disabled state for both pickers',
          '- Min/Max global date constraints',
          '- Optional top-level label with required indicator',
          '',
          '### Import',
          '```tsx',
          "import { DateRangePickerInput } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Label above the range picker' },
    startLabel: { control: 'text', description: 'Label for the start picker' },
    endLabel: { control: 'text', description: 'Label for the end picker' },
    startPlaceholder: { control: 'text', description: 'Placeholder for the start picker' },
    endPlaceholder: { control: 'text', description: 'Placeholder for the end picker' },
    startError: { control: 'text', description: 'Error message for the start picker' },
    endError: { control: 'text', description: 'Error message for the end picker' },
    disabled: { control: 'boolean', description: 'Disable both pickers' },
    clearable: { control: 'boolean', description: 'Show clear button when value is set' },
    required: { control: 'boolean', description: 'Adds * to the label' },
    onChange: { action: 'onChange' },
  },
};

export default meta;
type Story = StoryObj<DateRangePickerInputProps>;

export const Playground: Story = {
  args: {
    label: 'Booking period',
    value: { start: '2024-06-01', end: '2024-06-14' },
    startLabel: 'Start',
    endLabel: 'End',
    startPlaceholder: 'Check-in',
    endPlaceholder: 'Check-out',
    disabled: false,
    clearable: false,
    required: false,
    startError: '',
    endError: '',
    onChange: fn(),
  },
  render: (args) => <DateRangePickerInputPlayground key={JSON.stringify(args.value)} {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const WithValues: Story = {
  name: 'With Values',
  render: () => <DateRangePickerInputWithValues />,
  parameters: { docs: { source: { code: withValuesSource } } },
};

export const CustomLabels: Story = {
  name: 'Custom Labels',
  render: () => <DateRangePickerInputCustomLabels />,
  parameters: { docs: { source: { code: customLabelsSource } } },
};

export const EmptyWithPlaceholders: Story = {
  name: 'Empty with Placeholders',
  render: () => <DateRangePickerInputEmptyWithPlaceholders />,
  parameters: { docs: { source: { code: emptyWithPlaceholdersSource } } },
};

export const WithErrors: Story = {
  name: 'With Errors',
  render: () => <DateRangePickerInputWithErrors />,
  parameters: { docs: { source: { code: withErrorsSource } } },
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
  render: () => <DateRangePickerInputDisabled />,
};

export const DateConstraints: Story = {
  name: 'Min/Max Constraints',
  render: () => <DateRangePickerInputDateConstraints />,
  parameters: { docs: { source: { code: dateConstraintsSource } } },
};

export const Clearable: Story = {
  name: 'Clearable',
  render: () => <DateRangePickerInputClearable />,
  parameters: { docs: { source: { code: clearableSource } } },
};

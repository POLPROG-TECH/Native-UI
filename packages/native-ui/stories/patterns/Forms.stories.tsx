import type { Meta, StoryObj } from '@storybook/react';
import { FormsExpenseEntry } from '../examples/Forms/ExpenseEntry';
import { FormsWithValidation } from '../examples/Forms/WithValidation';
import { FormsFilterPanel } from '../examples/Forms/FilterPanel';
import expenseEntrySource from '../examples/Forms/ExpenseEntry.tsx?raw';
import withValidationSource from '../examples/Forms/WithValidation.tsx?raw';
import filterPanelSource from '../examples/Forms/FilterPanel.tsx?raw';

const meta: Meta = {
  title: 'Patterns/Forms',
  parameters: {
    docs: {
      description: {
        component: [
          'Common form layouts combining native-ui components.',
          'These patterns show how to compose inputs, selects, radios, checkboxes, and buttons into real forms.',
          '',
          '### Examples',
          '- Expense entry form',
          '- Settings forms',
          '- Filter/sort forms',
          '',
          '### Guidelines',
          '- Use `VStack gap="md"` between form fields',
          '- Use `VStack gap="xl"` between form sections',
          '- Place primary action button at the bottom',
          '- Show validation errors inline',
          '- For values, validation and submit, use `useForm` from [Modules / Forms](?path=/docs/modules-forms--docs)',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const ExpenseEntry: Story = {
  name: 'Expense Entry Form',
  render: () => <FormsExpenseEntry />,
  parameters: { docs: { source: { code: expenseEntrySource } } },
};

export const WithValidation: Story = {
  name: 'Form with Validation',
  render: () => <FormsWithValidation />,
  parameters: { docs: { source: { code: withValidationSource } } },
};

export const FilterPanel: Story = {
  name: 'Filter / Sort Panel',
  render: () => <FormsFilterPanel />,
  parameters: { docs: { source: { code: filterPanelSource } } },
};

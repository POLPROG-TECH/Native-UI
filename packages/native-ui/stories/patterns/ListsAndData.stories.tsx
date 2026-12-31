import type { Meta, StoryObj } from '@storybook/react';
import { ListsAndDataExpenseList } from '../examples/ListsAndData/ExpenseList';
import { ListsAndDataCategorySummary } from '../examples/ListsAndData/CategorySummary';
import { ListsAndDataSettingsPage } from '../examples/ListsAndData/SettingsPage';
import { ListsAndDataDashboardCards } from '../examples/ListsAndData/DashboardCards';
import expenseListSource from '../examples/ListsAndData/ExpenseList.tsx?raw';
import categorySummarySource from '../examples/ListsAndData/CategorySummary.tsx?raw';
import settingsPageSource from '../examples/ListsAndData/SettingsPage.tsx?raw';
import dashboardCardsSource from '../examples/ListsAndData/DashboardCards.tsx?raw';

const meta: Meta = {
  title: 'Patterns/Lists & Data',
  parameters: {
    docs: {
      description: {
        component: [
          'Patterns for displaying lists, grouped settings, and data summaries.',
          '',
          '### Examples',
          '- Expense list with amounts',
          '- Settings screens with grouped sections',
          '- Category summaries with progress bars',
          '- Dashboard cards',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const ExpenseList: Story = {
  name: 'Expense List',
  render: () => <ListsAndDataExpenseList />,
  parameters: { docs: { source: { code: expenseListSource } } },
};

export const CategorySummary: Story = {
  name: 'Category Summary',
  render: () => <ListsAndDataCategorySummary />,
  parameters: { docs: { source: { code: categorySummarySource } } },
};

export const SettingsPage: Story = {
  name: 'Settings Page',
  render: () => <ListsAndDataSettingsPage />,
  parameters: { docs: { source: { code: settingsPageSource } } },
};

export const DashboardCards: Story = {
  name: 'Dashboard Cards',
  render: () => <ListsAndDataDashboardCards />,
  parameters: { docs: { source: { code: dashboardCardsSource } } },
};

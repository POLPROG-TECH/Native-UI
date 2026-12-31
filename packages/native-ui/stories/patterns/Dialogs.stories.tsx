import type { Meta, StoryObj } from '@storybook/react';
import { DialogsDeleteConfirmationDialog } from '../examples/Dialogs/DeleteConfirmationDialog';
import { DialogsQuickAddForm } from '../examples/Dialogs/QuickAddForm';
import { DialogsInformationAlert } from '../examples/Dialogs/InformationAlert';
import deleteConfirmationDialogSource from '../examples/Dialogs/DeleteConfirmationDialog.tsx?raw';
import quickAddFormSource from '../examples/Dialogs/QuickAddForm.tsx?raw';
import informationAlertSource from '../examples/Dialogs/InformationAlert.tsx?raw';

const meta: Meta = {
  title: 'Patterns/Dialogs & Sheets',
  /** The docs page would open all of these dialogs at once. */
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        component: [
          'Common modal dialog patterns using Modal and BottomSheet components.',
          '',
          '### Patterns covered',
          '- Delete confirmation (destructive)',
          '- Quick add form in modal',
          '- Information alert',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const DeleteConfirmationDialog: Story = {
  name: 'Delete Confirmation',
  render: () => <DialogsDeleteConfirmationDialog />,
  parameters: { docs: { source: { code: deleteConfirmationDialogSource } } },
};

export const QuickAddForm: Story = {
  name: 'Quick Add Form Modal',
  render: () => <DialogsQuickAddForm />,
  parameters: { docs: { source: { code: quickAddFormSource } } },
};

export const InformationAlert: Story = {
  name: 'Information Alert',
  render: () => <DialogsInformationAlert />,
  parameters: { docs: { source: { code: informationAlertSource } } },
};

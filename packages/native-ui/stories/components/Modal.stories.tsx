import type { Meta, StoryObj } from '@storybook/react';
import { Modal } from '../../src/components/Modal';
import type { ModalProps } from '../../src/components/Modal';
import { ModalPlayground } from '../examples/Modal/Playground';
import { ModalConfirmationDialog } from '../examples/Modal/ConfirmationDialog';
import { ModalFormDialog } from '../examples/Modal/FormDialog';
import { ModalNonDismissable } from '../examples/Modal/NonDismissable';
import playgroundSource from '../examples/Modal/Playground.tsx?raw';
import confirmationDialogSource from '../examples/Modal/ConfirmationDialog.tsx?raw';
import formDialogSource from '../examples/Modal/FormDialog.tsx?raw';
import nonDismissableSource from '../examples/Modal/NonDismissable.tsx?raw';

const meta: Meta<ModalProps> = {
  title: 'Components/Modal',
  component: Modal,
  /** The docs page would open all of these dialogs at once. */
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        component: [
          'Centered dialog overlay for confirmations, forms, and important actions.',
          '',
          '### Features',
          '- Fade animation for smooth transitions',
          '- Backdrop press to dismiss (configurable)',
          '- Optional title, content, and footer areas',
          '- KeyboardAvoidingView on iOS for forms',
          '- Max width: 400px, 85% of screen width',
          '',
          '### When to use',
          '- Confirmation dialogs (delete, discard)',
          '- Small forms (rename, add note)',
          '- Important decisions requiring attention',
          '',
          '### When NOT to use',
          '- Long forms → use full screen or BottomSheet',
          '- Non-blocking information → use Toast',
          '- Options/menus → use BottomSheet',
          '',
          '### Import',
          '```tsx',
          "import { Modal } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    visible: { table: { disable: true } },
    title: { control: 'text' },
    dismissable: { control: 'boolean' },
    onClose: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<ModalProps>;

export const Playground: Story = {
  render: () => <ModalPlayground />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const ConfirmationDialog: Story = {
  name: 'Confirmation Dialog',
  render: () => <ModalConfirmationDialog />,
  parameters: { docs: { source: { code: confirmationDialogSource } } },
};

export const FormDialog: Story = {
  name: 'Form Dialog',
  render: () => <ModalFormDialog />,
  parameters: { docs: { source: { code: formDialogSource } } },
};

export const NonDismissable: Story = {
  name: 'Non-Dismissable',
  render: () => <ModalNonDismissable />,
  parameters: { docs: { source: { code: nonDismissableSource } } },
};

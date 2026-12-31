import type { Meta, StoryObj } from '@storybook/react';
import { BottomSheet } from '../../src/components/BottomSheet';
import type { BottomSheetProps } from '../../src/components/BottomSheet';
import { BottomSheetPlayground } from '../examples/BottomSheet/Playground';
import { BottomSheetActionMenu } from '../examples/BottomSheet/ActionMenu';
import { BottomSheetFilterSheet } from '../examples/BottomSheet/FilterSheet';
import playgroundSource from '../examples/BottomSheet/Playground.tsx?raw';
import actionMenuSource from '../examples/BottomSheet/ActionMenu.tsx?raw';
import filterSheetSource from '../examples/BottomSheet/FilterSheet.tsx?raw';

const meta: Meta<BottomSheetProps> = {
  title: 'Components/BottomSheet',
  component: BottomSheet,
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        component: [
          'Slide-up panel from the bottom of the screen. Ideal for menus, filters, and contextual actions.',
          '',
          '### Features',
          '- Slide-up animation from bottom',
          '- Backdrop press to dismiss (configurable)',
          '- Drag handle for visual affordance',
          '- Full width on phones; capped at `bottomSheet.maxWidth` (640) and centered on tablets and web',
          '- Uses react-native-reanimated for smooth animation',
          '- `BottomSheet.Header` names the sheet for screen readers on web; without one pass `accessibilityLabel`',
          '',
          '### When to use',
          '- Filter panels',
          '- Action menus',
          '- Quick forms',
          '- Contextual options',
          '',
          '### When NOT to use',
          '- Confirmation dialogs → use `Modal`',
          '- Full-screen forms → use navigation',
          '',
          '### Import',
          '```tsx',
          "import { BottomSheet } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    visible: { table: { disable: true } },
    dismissable: { control: 'boolean' },
    onClose: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<BottomSheetProps>;

export const Playground: Story = {
  args: { dismissable: true },
  render: (args) => <BottomSheetPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const ActionMenu: Story = {
  name: 'Action Menu',
  render: () => <BottomSheetActionMenu />,
  parameters: { docs: { source: { code: actionMenuSource } } },
};

export const FilterSheet: Story = {
  name: 'Filter Sheet',
  render: () => <BottomSheetFilterSheet />,
  parameters: { docs: { source: { code: filterSheetSource } } },
};

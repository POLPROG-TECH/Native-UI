import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { BottomSheet } from '../../src/components/BottomSheet';
import type { BottomSheetProps } from '../../src/components/BottomSheet';
import { BottomSheetPlayground } from '../examples/BottomSheet/Playground';
import { BottomSheetActionMenu } from '../examples/BottomSheet/ActionMenu';
import { BottomSheetFilterSheet } from '../examples/BottomSheet/FilterSheet';
import { BottomSheetSnapPoints } from '../examples/BottomSheet/SnapPoints';
import playgroundSource from '../examples/BottomSheet/Playground.tsx?raw';
import actionMenuSource from '../examples/BottomSheet/ActionMenu.tsx?raw';
import filterSheetSource from '../examples/BottomSheet/FilterSheet.tsx?raw';
import snapPointsSource from '../examples/BottomSheet/SnapPoints.tsx?raw';

const meta: Meta<BottomSheetProps> = {
  id: 'components-bottomsheet',
  title: 'Components/Overlays/BottomSheet',
  component: BottomSheet,
  parameters: {
    docs: {
      description: {
        component: [
          'Slide-up panel from the bottom of the screen. Ideal for menus, filters, and contextual actions.',
          '',
          '### Features',
          '- Slide-up animation from bottom',
          '- Backdrop press to dismiss (configurable)',
          '- Swipe down on the handle or the header to dismiss',
          '- Full width on phones; capped at `bottomSheet.maxWidth` (640) and centered on tablets and web',
          '- Uses react-native-reanimated for smooth animation',
          '- `BottomSheet.Header` names the sheet for screen readers on web; without one pass `accessibilityLabel`',
          '',
          '### Snap points',
          "`snapPoints={['45%', '90%']}` lets the sheet rest at several heights, lowest first. A drag or a flick takes it to the next one, below the lowest it closes. Inside use `BottomSheet.ScrollView`: at the top height its content scrolls, and once the content is back at its start the same finger drags the sheet. A tap on the handle, or Enter, goes to the next height.",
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
        ].join('\n'),
      },
    },
  },
  argTypes: {
    visible: { table: { disable: true } },
    dismissable: { control: 'boolean' },
    snapPoints: { control: false },
    snapIndex: { control: false },
    defaultSnapIndex: { control: false },
    haptic: { control: false },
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

export const SnapPoints: Story = {
  globals: { locale: 'en' },
  render: () => <BottomSheetSnapPoints />,
  parameters: { docs: { source: { code: snapPointsSource } } },
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);

    await userEvent.click(within(canvasElement).getByRole('button', { name: /places nearby/ }));

    const sheet = await page.findByTestId('places');
    const lowTop = () => sheet.getBoundingClientRect().top;

    await waitFor(() => expect(lowTop()).toBeLessThan(window.innerHeight));

    const before = lowTop();

    await userEvent.click(page.getByRole('button', { name: 'Resize' }));

    await waitFor(() => expect(lowTop()).toBeLessThan(before));
  },
};

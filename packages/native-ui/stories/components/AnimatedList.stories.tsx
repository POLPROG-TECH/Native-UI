import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { AnimatedList, type AnimatedListProps } from '../../src/components/AnimatedList';
import { AnimatedListChangingHeights } from '../examples/AnimatedList/ChangingHeights';
import { AnimatedListPlayground } from '../examples/AnimatedList/Playground';
import changingHeightsSource from '../examples/AnimatedList/ChangingHeights.tsx?raw';
import playgroundSource from '../examples/AnimatedList/Playground.tsx?raw';

const meta: Meta<AnimatedListProps<string>> = {
  id: 'components-animatedlist',
  title: 'Components/Lists/AnimatedList',
  component: AnimatedList,
  argTypes: {
    data: { control: false },
    keyExtractor: { control: false },
    renderItem: { control: false },
    gap: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'A list whose rows move to their new places when the data changes. Change the array, and the list does the rest: a new row fades in while the others make room, a removed one fades out while they close the gap, and a new order slides into place.',
          '',
          '### When to use',
          '- Carts, tasks, filters, uploads: short lists that change while the user looks at them.',
          '- With `SwipeableRow` for rows that a swipe removes.',
          '',
          '### When NOT to use',
          'It draws every row. For hundreds of them take a `FlatList`. It does not scroll by itself, so put it in a `ScrollView`.',
          '',
          '### Behavior',
          '- `keyExtractor` tells the rows apart, so a key has to stay the same while the row exists. An index is no key.',
          '- A change during a move bends it from where the rows are, and a row that comes back while it fades out turns around.',
          '- The first rows are there at once. With reduced motion every change is.',
          '',
          '### Theming',
          'Space, sizes and timing come from `components.animatedList`, the bounce from `motion.bounce.slide`.',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj<AnimatedListProps<string>>;

export const Playground: Story = {
  render: () => <AnimatedListPlayground />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: 'Remove Pay the rent' }));
    await waitFor(() => expect(canvas.queryByText('Pay the rent')).not.toBeInTheDocument());

    await userEvent.click(canvas.getByRole('button', { name: 'Add' }));
    await waitFor(() => expect(canvas.getByText('Pay the rent')).toBeVisible());
  },
};

export const ChangingHeights: Story = {
  render: () => <AnimatedListChangingHeights />,
  parameters: { docs: { source: { code: changingHeightsSource } } },
};

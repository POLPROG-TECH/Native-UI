import type { Meta, StoryObj } from '@storybook/react';
import { within, userEvent, expect, fn, waitFor } from 'storybook/test';
import { SearchBar } from '../../src/components/SearchBar';
import type { SearchBarProps } from '../../src/components/SearchBar';
import { SearchBarPlayground } from '../examples/SearchBar/Playground';
import { SearchBarClearInteraction } from '../examples/SearchBar/ClearInteraction';
import { SearchBarWithPlaceholder } from '../examples/SearchBar/WithPlaceholder';
import { SearchBarCustomDebounce } from '../examples/SearchBar/CustomDebounce';
import { SearchBarPrefilledSearch } from '../examples/SearchBar/PrefilledSearch';
import playgroundSource from '../examples/SearchBar/Playground.tsx?raw';
import clearInteractionSource from '../examples/SearchBar/ClearInteraction.tsx?raw';
import withPlaceholderSource from '../examples/SearchBar/WithPlaceholder.tsx?raw';
import customDebounceSource from '../examples/SearchBar/CustomDebounce.tsx?raw';
import prefilledSearchSource from '../examples/SearchBar/PrefilledSearch.tsx?raw';

const meta: Meta<SearchBarProps> = {
  title: 'Components/SearchBar',
  component: SearchBar,
  parameters: {
    docs: {
      description: {
        component: [
          'Search input with built-in debounce and clear button. Fires `onChangeText` after the debounce delay.',
          '',
          '### Features',
          '- Built-in debounce (default 300ms)',
          '- A clear button appears when text is entered',
          '- Search icon prefix',
          '',
          '### Accessibility',
          '- Named by `accessibilityLabel`, or by the placeholder without it',
          '',
          '### Design tokens',
          '- Background: `colors.surfaceSecondary`',
          '- Border radius: `borderRadius.lg`',
          '',
          '### Import',
          '```tsx',
          "import { SearchBar } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    placeholder: { control: 'text' },
    debounceMs: { control: { type: 'number', min: 0, max: 1000, step: 50 } },
    onChangeText: { action: 'onChangeText (debounced)' },
  },
};

export default meta;
type Story = StoryObj<SearchBarProps>;

export const Playground: Story = {
  args: { onChangeText: fn() },
  render: (args) => <SearchBarPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText('Search entries...');
    await expect(input).toBeInTheDocument();
    await userEvent.type(input, 'office');
    await expect(input).toHaveValue('office');
    await waitFor(
      async () => {
        const calls = (args.onChangeText as ReturnType<typeof fn>).mock.calls;
        await expect(calls[calls.length - 1]?.[0]).toBe('office');
      },
      { timeout: 2000 },
    );
  },
};

/** Typing then clearing must leave the input empty and trigger the spy with ''. */
export const ClearInteraction: Story = {
  name: 'Interaction · Type then clear',
  args: { onChangeText: fn() },
  render: (args) => <SearchBarClearInteraction {...args} />,
  parameters: { docs: { source: { code: clearInteractionSource } } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText('Search entries...') as HTMLInputElement;
    await userEvent.type(input, 'query');
    await expect(input).toHaveValue('query');
    await userEvent.clear(input);
    await expect(input).toHaveValue('');
    await waitFor(
      async () => {
        const calls = (args.onChangeText as ReturnType<typeof fn>).mock.calls;
        await expect(calls[calls.length - 1]?.[0]).toBe('');
      },
      { timeout: 2000 },
    );
  },
};

export const WithPlaceholder: Story = {
  name: 'Custom Placeholder',
  render: () => <SearchBarWithPlaceholder />,
  parameters: { docs: { source: { code: withPlaceholderSource } } },
};

export const CustomDebounce: Story = {
  name: 'Custom Debounce',
  render: () => <SearchBarCustomDebounce />,
  parameters: { docs: { source: { code: customDebounceSource } } },
};

export const PrefilledSearch: Story = {
  name: 'Pre-filled Value',
  render: () => <SearchBarPrefilledSearch />,
  parameters: { docs: { source: { code: prefilledSearchSource } } },
};

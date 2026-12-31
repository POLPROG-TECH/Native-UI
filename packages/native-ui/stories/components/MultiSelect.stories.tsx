import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { MultiSelect, type MultiSelectProps } from '../../src/components/MultiSelect';
import { MultiSelectPlayground } from '../examples/MultiSelect/Playground';
import { MultiSelectLimit } from '../examples/MultiSelect/Limit';
import { MultiSelectThousandOptions } from '../examples/MultiSelect/ThousandOptions';
import playgroundSource from '../examples/MultiSelect/Playground.tsx?raw';
import limitSource from '../examples/MultiSelect/Limit.tsx?raw';
import thousandOptionsSource from '../examples/MultiSelect/ThousandOptions.tsx?raw';

const meta: Meta<MultiSelectProps> = {
  title: 'Components/MultiSelect',
  tags: ['new'],
  component: MultiSelect,
  parameters: {
    docs: {
      description: {
        component: [
          'Field that chooses several options in a bottom sheet. For one value use `Select`; both share the sheet, the search and the loading states.',
          '',
          '### Behavior',
          '- `commitOn="confirm"` (default): changes stay in the sheet until the user presses OK, which calls `onChange` once. Cancel, the backdrop and the Back button drop them.',
          '- `commitOn="change"`: every tap calls `onChange` at once and the sheet has only a Done button.',
          '- `searchable` filters `options` on the device, ignoring case and diacritics. `onSearch` hands the query to your app instead.',
          '- Choices stay selected while a filter hides them. Pass `selectedOptions` when the chosen options may be missing from the current results.',
          '- `maxSelected` disables the remaining rows and says why.',
          '',
          '### Accessibility',
          'Rows are checkboxes. The number of chosen options is announced after each change, and a long list opens at the first chosen one.',
          '',
          '### In a product',
          '[Profile](?path=/story/product-examples-profile--profile) searches skills on a simulated server.',
          '',
          '### Import',
          '```tsx',
          "import { MultiSelect } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text' },
    searchable: { control: 'boolean' },
    maxSelected: { control: { type: 'number', min: 1, max: 6 } },
    commitOn: { control: 'inline-radio', options: ['confirm', 'change'] },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<MultiSelectProps>;

export const Playground: Story = {
  globals: { locale: 'en' },
  args: { onChange: fn() },
  render: (args) => <MultiSelectPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const screen = within(document.body);

    await userEvent.click(await canvas.findByRole('button', { name: /skills/i }));
    await userEvent.type(await screen.findByRole('textbox', { name: /search/i }), 'kot');
    await userEvent.click(await screen.findByRole('checkbox', { name: 'Kotlin' }));
    await expect(args.onChange).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: 'OK' }));
    await waitFor(() => expect(args.onChange).toHaveBeenCalledWith(['react', 'kotlin']));
    await expect(args.onChange).toHaveBeenCalledTimes(1);
  },
};

export const Limit: Story = {
  name: 'Limit, Changes at Once',
  render: () => <MultiSelectLimit />,
  parameters: { docs: { source: { code: limitSource } } },
};

/**
 * The list moves and draws rows only when the browser gives it a frame, and a
 * busy machine can hold frames back for seconds. Rows outside of the view even
 * wait for idle time, which may never come, so the story scrolls to them.
 */
const ROWS_DRAWN = { timeout: 10000 };

function isInside(row: HTMLElement, list: HTMLElement): boolean {
  const { top, bottom } = row.getBoundingClientRect();
  const visible = list.getBoundingClientRect();

  return top >= visible.top && bottom <= visible.bottom;
}

export const ThousandOptions: Story = {
  name: '1,000 Options',
  globals: { locale: 'en' },
  render: () => <MultiSelectThousandOptions />,
  parameters: { docs: { source: { code: thousandOptionsSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const screen = within(document.body);

    await userEvent.click(await canvas.findByRole('button', { name: /people/i }));

    const list = await screen.findByRole('group');
    const chosen = await screen.findByRole('checkbox', { name: 'Łucja Żak, team 36' });

    await waitFor(() => expect(isInside(chosen, list)).toBe(true), ROWS_DRAWN);
    await expect(chosen).toBeChecked();

    list.scrollTop -= list.clientHeight;
    const earlier = await within(list).findByText('Ewa Wójcik, team 35', undefined, ROWS_DRAWN);

    await waitFor(() => expect(isInside(earlier, list)).toBe(true), ROWS_DRAWN);

    list.scrollTop = 0;
    const first = await within(list).findByText('Łucja Żak, team 1', undefined, ROWS_DRAWN);

    await waitFor(() => expect(isInside(first, list)).toBe(true), ROWS_DRAWN);
  },
};

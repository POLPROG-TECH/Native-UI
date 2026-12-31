import { fn, within, userEvent, expect, waitFor } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react';
import { SelectPlayground } from '../examples/Select/Playground';
import { SelectCancelInteraction } from '../examples/Select/CancelInteraction';
import { SelectWithIcons } from '../examples/Select/WithIcons';
import { SelectWithIconSlots } from '../examples/Select/WithIconSlots';
import { SelectWithoutIcons } from '../examples/Select/WithoutIcons';
import { SelectErrorState } from '../examples/Select/ErrorState';
import { SelectDisabled } from '../examples/Select/Disabled';
import { SelectDisabledOption } from '../examples/Select/DisabledOption';
import { SelectLoadMore } from '../examples/Select/LoadMore';
import { SelectRemoteSearch } from '../examples/Select/RemoteSearch';
import { SelectSearchable } from '../examples/Select/Searchable';
import playgroundSource from '../examples/Select/Playground.tsx?raw';
import cancelInteractionSource from '../examples/Select/CancelInteraction.tsx?raw';
import withIconsSource from '../examples/Select/WithIcons.tsx?raw';
import withIconSlotsSource from '../examples/Select/WithIconSlots.tsx?raw';
import withoutIconsSource from '../examples/Select/WithoutIcons.tsx?raw';
import errorStateSource from '../examples/Select/ErrorState.tsx?raw';
import disabledSource from '../examples/Select/Disabled.tsx?raw';
import disabledOptionSource from '../examples/Select/DisabledOption.tsx?raw';
import loadMoreSource from '../examples/Select/LoadMore.tsx?raw';
import remoteSearchSource from '../examples/Select/RemoteSearch.tsx?raw';
import searchableSource from '../examples/Select/Searchable.tsx?raw';

const meta: Meta = {
  title: 'Components/Select',
  parameters: {
    docs: {
      description: {
        component: [
          'Selection control with no native dependencies. Generic over the value type `<T>`.',
          '',
          '### Features',
          '- Options open in a `BottomSheet`: drag handle, swipe and VoiceOver escape-gesture dismissal, keyboard avoidance, safe area',
          '- The sheet is capped at `bottomSheet.maxWidth` (640) and centered on tablets and web',
          '- Optional icons per option: an `IconSlot` render function `({ color, size }) => node`, a node or an emoji string',
          '- Hairline separators, checkmark on the selected option',
          '- Full-width Cancel action that closes without calling `onChange`',
          '- Search on the device (`searchable`) or in your app (`onSearch` with `status`, `onRetry` and `onEndReached`)',
          '- A long list opens at the selected option and renders only the visible rows',
          '- Keyboard focus ring on the trigger and the options',
          '- Error/required states matching Input component',
          '',
          '### Design tokens',
          '- `theme.components.select` for the trigger and option rows',
          '- `theme.components.bottomSheet` for the sheet surface, handle, paddings and width cap',
          '',
          '### Import',
          '```tsx',
          "import { Select } from '@polprog/native-ui';",
          "import type { SelectOption } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
};

export default meta;

export const Playground: StoryObj<{ onChange: (v: string) => void }> = {
  args: { onChange: fn() },
  render: (args) => <SelectPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const trigger = await canvas.findByRole('button', { name: /category/i });
    await userEvent.click(trigger);
    const screen = within(document.body);
    const option = await waitFor(() => screen.getByRole('radio', { name: /food & drink/i }), {
      timeout: 3000,
    });
    await userEvent.click(option);
    await waitFor(
      async () => {
        await expect(args.onChange).toHaveBeenCalledWith('food');
      },
      { timeout: 3000 },
    );
  },
};

/** Cancelling the modal must NOT call `onChange`. */
export const CancelInteraction: StoryObj<{ onChange: (v: string) => void }> = {
  name: 'Interaction · Cancel does not fire onChange',
  /* The play function finds the button by its English label. */
  globals: { locale: 'en' },
  args: { onChange: fn() },
  render: (args) => <SelectCancelInteraction {...args} />,
  parameters: { docs: { source: { code: cancelInteractionSource } } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const trigger = await canvas.findByRole('button', { name: /category/i });
    await userEvent.click(trigger);
    const screen = within(document.body);
    const cancel = await waitFor(() => screen.getByRole('button', { name: /cancel/i }), {
      timeout: 3000,
    });
    await userEvent.click(cancel);
    await expect(args.onChange).not.toHaveBeenCalled();
  },
};

export const WithIcons: StoryObj = {
  name: 'With Icons',
  render: () => <SelectWithIcons />,
  parameters: { docs: { source: { code: withIconsSource } } },
};

export const WithIconSlots: StoryObj = {
  name: 'With Themed Icons',
  render: () => <SelectWithIconSlots />,
  parameters: { docs: { source: { code: withIconSlotsSource } } },
};

export const WithoutIcons: StoryObj = {
  name: 'Without Icons',
  render: () => <SelectWithoutIcons />,
  parameters: { docs: { source: { code: withoutIconsSource } } },
};

export const ErrorState: StoryObj = {
  name: 'Error State',
  render: () => <SelectErrorState />,
  parameters: { docs: { source: { code: errorStateSource } } },
};

export const Disabled: StoryObj = {
  name: 'Disabled',
  parameters: {
    docs: { source: { code: disabledSource } },
    a11y: {
      /* WCAG 1.4.3 exempts inactive controls; the dimmed look is intentional. */
      options: { rules: { 'color-contrast': { enabled: false } } },
    },
  },
  render: () => <SelectDisabled />,
};

export const DisabledOption: StoryObj = {
  name: 'Disabled Option',
  globals: { locale: 'en' },
  render: () => <SelectDisabledOption />,
  parameters: { docs: { source: { code: disabledOptionSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const screen = within(document.body);

    await userEvent.click(await canvas.findByRole('button', { name: /delivery/i }));
    await expect(await screen.findByRole('radio', { name: /store pickup/i })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
    await userEvent.click(screen.getByRole('radio', { name: 'Parcel locker' }));
    await expect(
      await canvas.findByRole('button', { name: /delivery, parcel locker/i }),
    ).toBeVisible();
  },
};

export const Searchable: StoryObj = {
  globals: { locale: 'en' },
  render: () => <SelectSearchable />,
  parameters: { docs: { source: { code: searchableSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const screen = within(document.body);

    await userEvent.click(await canvas.findByRole('button', { name: /city/i }));
    await userEvent.type(await screen.findByRole('textbox', { name: /search/i }), 'lodz');
    await userEvent.click(await screen.findByRole('radio', { name: 'Łódź' }));
    await expect(await canvas.findByRole('button', { name: /city, łódź/i })).toBeVisible();
  },
};

export const RemoteSearch: StoryObj = {
  name: 'Search in the App',
  globals: { locale: 'en' },
  render: () => <SelectRemoteSearch />,
  parameters: { docs: { source: { code: remoteSearchSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const screen = within(document.body);

    await userEvent.click(await canvas.findByRole('button', { name: /country/i }));
    await userEvent.type(await screen.findByRole('textbox', { name: /search/i }), 'error');
    await userEvent.click(await screen.findByRole('button', { name: /try again|retry/i }));
    await userEvent.clear(screen.getByRole('textbox', { name: /search/i }));
    await userEvent.type(screen.getByRole('textbox', { name: /search/i }), 'spa');
    await userEvent.click(await screen.findByRole('radio', { name: 'Spain' }));
    await expect(await canvas.findByRole('button', { name: /country, spain/i })).toBeVisible();
  },
};

export const LoadMore: StoryObj = {
  name: 'Next Page at the End of the List',
  render: () => <SelectLoadMore />,
  parameters: { docs: { source: { code: loadMoreSource } } },
};

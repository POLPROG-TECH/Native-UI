import preview from '../../.storybook/preview';
import { within, expect, waitFor } from 'storybook/test';
import { mockEndpoints } from '../../.storybook/msw/handlers';
import { mockNetwork, NETWORK_STORY } from '../../.storybook/msw/mockNetwork';
import { EntryList } from '../examples/Network/EntryList';
import { PendingEntries } from '../examples/Network/PendingEntries';
import entryListSource from '../examples/Network/EntryList.tsx?raw';
import pendingEntriesSource from '../examples/Network/PendingEntries.tsx?raw';

const meta = preview.meta({
  title: 'Patterns/Network · Loading States',
  loaders: [mockNetwork()],
  parameters: {
    docs: {
      story: NETWORK_STORY,
      description: {
        component: [
          'Loading flow behind a real `fetch()`. One `EntryList` example shows a skeleton, then the entries, an empty state or an error.',
          '',
          'Storybook answers the request with a mock (MSW), and each story picks a different answer. The copied file calls `https://api.example.com/entries`: replace the URL with your endpoint.',
          '',
          '### Stories',
          '- **Success** - default handler returns 5 entries after ~600ms.',
          '- **Empty** - handler returns `[]` after ~500ms.',
          '- **Error 500** - handler returns 500 JSON after ~500ms.',
          '- **Slow (3s)** - exercise skeleton animation under realistic latency.',
          '- **Pending (forever)** - useful for infinite-spinner screenshots.',
        ].join('\n'),
      },
    },
  },
});

export const Success = meta.story({
  parameters: { docs: { source: { code: entryListSource } } },
  render: () => <EntryList />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(
      async () => {
        await expect(canvas.getByText('Groceries')).toBeInTheDocument();
      },
      { timeout: 5000 },
    );
  },
});

export const Empty = meta.story({
  loaders: [mockNetwork(mockEndpoints.entriesEmpty())],
  parameters: {
    docs: { source: { code: entryListSource } },
  },
  render: () => <EntryList />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(
      async () => {
        await expect(canvas.getByText(/no entries yet/i)).toBeInTheDocument();
      },
      { timeout: 5000 },
    );
  },
});

export const Error500 = meta.story({
  name: 'Error (500)',
  loaders: [mockNetwork(mockEndpoints.entriesError())],
  parameters: {
    docs: { source: { code: entryListSource } },
  },
  render: () => <EntryList />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(
      async () => {
        await expect(canvas.getByText(/could not load/i)).toBeInTheDocument();
      },
      { timeout: 5000 },
    );
  },
});

export const Slow = meta.story({
  name: 'Slow response (3 s)',
  loaders: [mockNetwork(mockEndpoints.entriesSlow(3000))],
  parameters: {
    docs: { source: { code: entryListSource } },
  },
  render: () => <EntryList />,
});

export const PendingForever = meta.story({
  name: 'Pending (forever)',
  loaders: [mockNetwork(mockEndpoints.entriesPending())],
  parameters: {
    docs: {
      source: { code: pendingEntriesSource },
      description: {
        story:
          'Use this story only for visual regression of the skeleton / spinner frame. The request never resolves so `play`-tests would time out - keep them off.',
      },
    },
  },
  render: () => <PendingEntries />,
});

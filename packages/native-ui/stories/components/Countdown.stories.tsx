import type { Meta, StoryObj } from '@storybook/react';
import { Countdown } from '../../src/components/Countdown';
import type { CountdownProps } from '../../src/components/Countdown';
import { CountdownPlayground } from '../examples/Countdown/Playground';
import { CountdownAllFormats } from '../examples/Countdown/AllFormats';
import { CountdownDailyChallenge } from '../examples/Countdown/DailyChallenge';
import { CountdownNearExpiry } from '../examples/Countdown/NearExpiry';
import { CountdownLowPriorityTick } from '../examples/Countdown/LowPriorityTick';
import playgroundSource from '../examples/Countdown/Playground.tsx?raw';
import allFormatsSource from '../examples/Countdown/AllFormats.tsx?raw';
import dailyChallengeSource from '../examples/Countdown/DailyChallenge.tsx?raw';
import nearExpirySource from '../examples/Countdown/NearExpiry.tsx?raw';
import lowPriorityTickSource from '../examples/Countdown/LowPriorityTick.tsx?raw';

const inFuture = (ms: number) => new Date(Date.now() + ms);

const meta: Meta<CountdownProps> = {
  title: 'Components/Countdown',
  component: Countdown,
  parameters: {
    docs: {
      description: {
        component: [
          'Self-ticking countdown text to a fixed deadline. Safely clears its interval on unmount and when the target changes.',
          '',
          '### Formats',
          '| Format | Example | Use case |',
          '|---|---|---|',
          '| `auto` | `2h 15m` or `15m 00s` | Default - show hours when ≥ 1h |',
          '| `hm`   | `2h 15m`            | Daily challenges (≥1h always) |',
          '| `hms`  | `2h 15m 04s`        | High-precision countdowns |',
          '| `ms`   | `15m 04s`           | Short timers (< 1h) |',
          '',
          '### Tick cost',
          'Default `tickMs = 1000`. For low-priority UI (a sidebar badge, a stat card) pass `30_000` (half-minute) to cut re-renders.',
          '',
          '### Import',
          '```tsx',
          "import { Countdown } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    to: { control: 'date', description: 'Target timestamp (Date / ms / ISO)' },
    format: {
      control: 'select',
      options: ['auto', 'hm', 'hms', 'ms'],
      description: 'Output format',
    },
    tickMs: {
      control: { type: 'number', min: 100, max: 60_000, step: 500 },
      description: 'Re-render interval in ms',
    },
    expiredLabel: { control: 'text' },
    variant: { control: 'text', description: 'Inherited from Text (body, caption, h3, …)' },
    color: { control: 'text', description: 'Theme color key (textSecondary, primary, error, …)' },
  },
};

export default meta;
type Story = StoryObj<CountdownProps>;

export const Playground: Story = {
  args: {
    to: inFuture(2 * 60 * 60 * 1000 + 15 * 60 * 1000),
    format: 'auto',
    tickMs: 1000,
    variant: 'body',
    color: 'textPrimary',
  },
  render: (args) => <CountdownPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const AllFormats: Story = {
  name: 'All formats',
  render: () => <CountdownAllFormats />,
  parameters: { docs: { source: { code: allFormatsSource } } },
};

export const DailyChallenge: Story = {
  name: 'Daily-challenge pattern',
  parameters: {
    docs: {
      source: { code: dailyChallengeSource },
      description: {
        story:
          'A caption with the remaining time under a challenge card. `renderLabel` adds a localised prefix.',
      },
    },
  },
  render: () => <CountdownDailyChallenge />,
};

export const NearExpiry: Story = {
  name: 'Near expiry + onExpire',
  parameters: {
    docs: {
      source: { code: nearExpirySource },
      description: {
        story:
          'Set the deadline 5 seconds in the future. When the countdown hits zero, `onExpire` fires once and the component swaps to `expiredLabel`.',
      },
    },
  },
  render: () => <CountdownNearExpiry />,
};

export const LowPriorityTick: Story = {
  name: 'Low-priority tick (30s)',
  parameters: {
    docs: {
      source: { code: lowPriorityTickSource },
      description: {
        story:
          'For UI that does not need second-level precision, use a longer `tickMs` to reduce re-renders.',
      },
    },
  },
  render: () => <CountdownLowPriorityTick />,
};

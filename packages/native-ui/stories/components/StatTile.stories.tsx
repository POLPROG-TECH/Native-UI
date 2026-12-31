import type { Meta, StoryObj } from '@storybook/react';
import { StatTile } from '../../src/components/StatTile';
import type { StatTileProps } from '../../src/components/StatTile';
import { StatTilePlayground } from '../examples/StatTile/Playground';
import { StatTileAllTones } from '../examples/StatTile/AllTones';
import { StatTileAllSizes } from '../examples/StatTile/AllSizes';
import { StatTileResultGrid } from '../examples/StatTile/ResultGrid';
import { StatTileAlignment } from '../examples/StatTile/Alignment';
import { StatTileLongValueNoMono } from '../examples/StatTile/LongValueNoMono';
import playgroundSource from '../examples/StatTile/Playground.tsx?raw';
import allTonesSource from '../examples/StatTile/AllTones.tsx?raw';
import allSizesSource from '../examples/StatTile/AllSizes.tsx?raw';
import resultGridSource from '../examples/StatTile/ResultGrid.tsx?raw';
import alignmentSource from '../examples/StatTile/Alignment.tsx?raw';
import longValueNoMonoSource from '../examples/StatTile/LongValueNoMono.tsx?raw';

const meta: Meta<StatTileProps> = {
  title: 'Components/StatTile',
  component: StatTile,
  parameters: {
    docs: {
      description: {
        component: [
          'Compact statistic tile - uppercase LABEL on top, bold value below, optional caption.',
          '',
          'Designed for score/result grids (Time · Moves · Score), dashboards, and social-share cards. Visually consistent with `Card` content density.',
          '',
          '### Tones',
          '| Tone | Color key |',
          '|---|---|',
          '| `neutral` | `textPrimary` |',
          '| `primary` | `primary` |',
          '| `success` | `success` |',
          '| `warning` | `warning` |',
          '| `error`   | `error` |',
          '',
          '### Sizes',
          '- `sm`: dashboard chips (12 label / 18 value)',
          '- `md`: result screens (11 label / 24 value) - **default**',
          '- `lg`: share cards (12 label / 32 value)',
          '',
          '### Import',
          '```tsx',
          "import { StatTile } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    value: { control: 'text' },
    caption: { control: 'text' },
    tone: { control: 'select', options: ['neutral', 'primary', 'success', 'warning', 'error'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    align: { control: 'inline-radio', options: ['left', 'center'] },
    mono: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<StatTileProps>;

export const Playground: Story = {
  args: {
    label: 'TIME',
    value: '01:24',
    caption: 'best: 02:13',
    tone: 'neutral',
    size: 'md',
    align: 'center',
    mono: true,
  },
  render: (args) => <StatTilePlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const AllTones: Story = {
  name: 'All tones',
  render: () => <StatTileAllTones />,
  parameters: { docs: { source: { code: allTonesSource } } },
};

export const AllSizes: Story = {
  name: 'All sizes',
  render: () => <StatTileAllSizes />,
  parameters: { docs: { source: { code: allSizesSource } } },
};

export const ResultGrid: Story = {
  name: 'Result-screen grid',
  parameters: {
    docs: {
      source: { code: resultGridSource },
      description: {
        story:
          'Typical composition at the end of a puzzle / workout: three tiles side-by-side with matching tones. Highlight the "new record" with `tone="success"` and a caption.',
      },
    },
  },
  render: () => <StatTileResultGrid />,
};

export const Alignment: Story = {
  name: 'Left vs centre alignment',
  render: () => <StatTileAlignment />,
  parameters: { docs: { source: { code: alignmentSource } } },
};

export const LongValueNoMono: Story = {
  name: 'Long value, proportional figures',
  parameters: {
    docs: {
      source: { code: longValueNoMonoSource },
      description: {
        story:
          'Turn `mono` off for non-numeric values where tabular figures hurt readability (e.g. ISO timestamps, locale strings).',
      },
    },
  },
  render: () => <StatTileLongValueNoMono />,
};

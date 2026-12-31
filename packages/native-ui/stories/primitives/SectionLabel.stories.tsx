import type { Meta, StoryObj } from '@storybook/react';
import { SectionLabel } from '../../src/primitives/SectionLabel';
import type { SectionLabelProps } from '../../src/primitives/SectionLabel';
import { SectionLabelPlayground } from '../examples/SectionLabel/Playground';
import { SectionLabelTransforms } from '../examples/SectionLabel/Transforms';
import { SectionLabelWithinSettingsGroup } from '../examples/SectionLabel/WithinSettingsGroup';
import playgroundSource from '../examples/SectionLabel/Playground.tsx?raw';
import transformsSource from '../examples/SectionLabel/Transforms.tsx?raw';
import withinSettingsGroupSource from '../examples/SectionLabel/WithinSettingsGroup.tsx?raw';

const meta: Meta<SectionLabelProps> = {
  title: 'Primitives/SectionLabel',
  component: SectionLabel,
  parameters: {
    docs: {
      description: {
        component: [
          'Uppercase label placed above grouped list items. Matches the iOS Settings-style group header.',
          '',
          '- Uses the `overline` typography variant (tighter, wider-tracked than `labelSmall`).',
          '- Renders with `accessibilityRole="header"` for screen readers.',
          '- Color defaults to `theme.colors.textTertiary`; override via `color`.',
          '',
          'Place it above a `ListSection`.',
          '',
          '### Import',
          '```tsx',
          "import { SectionLabel } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    children: { control: 'text' },
    transform: {
      control: 'select',
      options: ['uppercase', 'lowercase', 'capitalize', 'none'],
    },
    color: { control: 'color' },
  },
};

export default meta;
type Story = StoryObj<SectionLabelProps>;

export const Playground: Story = {
  args: { children: 'Account', transform: 'uppercase' },
  render: (args) => <SectionLabelPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const Transforms: Story = {
  render: () => <SectionLabelTransforms />,
  parameters: { docs: { source: { code: transformsSource } } },
};

export const WithinSettingsGroup: Story = {
  name: 'Within a Settings Group',
  render: () => <SectionLabelWithinSettingsGroup />,
  parameters: { docs: { source: { code: withinSettingsGroupSource } } },
};

import type { Meta, StoryObj } from '@storybook/react';
import { ListSection } from '../../src/components/ListSection';
import type { ListSectionProps } from '../../src/components/ListSection';
import { ListSectionPlayground } from '../examples/ListSection/Playground';
import { ListSectionWithFooter } from '../examples/ListSection/WithFooter';
import { ListSectionSettingsScreen } from '../examples/ListSection/SettingsScreen';
import playgroundSource from '../examples/ListSection/Playground.tsx?raw';
import withFooterSource from '../examples/ListSection/WithFooter.tsx?raw';
import settingsScreenSource from '../examples/ListSection/SettingsScreen.tsx?raw';

const meta: Meta<ListSectionProps> = {
  title: 'Components/ListSection',
  component: ListSection,
  parameters: {
    docs: {
      description: {
        component: [
          'Groups ListItem rows into a titled, rounded section. Typically used on settings screens.',
          '',
          '### Anatomy',
          '- Optional uppercase title above',
          '- Surface-colored rounded container for children',
          '- Optional footer note below',
          '',
          '### Import',
          '```tsx',
          "import { ListSection } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    footer: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<ListSectionProps>;

export const Playground: Story = {
  args: { title: 'General' },
  render: (args) => <ListSectionPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const WithFooter: Story = {
  name: 'With Footer',
  render: () => <ListSectionWithFooter />,
  parameters: { docs: { source: { code: withFooterSource } } },
};

export const SettingsScreen: Story = {
  name: 'Full Settings Screen',
  render: () => <ListSectionSettingsScreen />,
  parameters: { docs: { source: { code: settingsScreenSource } } },
};

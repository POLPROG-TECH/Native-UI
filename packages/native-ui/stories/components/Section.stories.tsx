import type { Meta, StoryObj } from '@storybook/react';
import { Section } from '../../src/components/Section';
import type { SectionProps } from '../../src/components/Section';
import { SectionPlayground } from '../examples/Section/Playground';
import { SectionWithAction } from '../examples/Section/WithAction';
import { SectionMultipleSections } from '../examples/Section/MultipleSections';
import playgroundSource from '../examples/Section/Playground.tsx?raw';
import withActionSource from '../examples/Section/WithAction.tsx?raw';
import multipleSectionsSource from '../examples/Section/MultipleSections.tsx?raw';

const meta: Meta<SectionProps> = {
  title: 'Components/Section',
  component: Section,
  parameters: {
    docs: {
      description: {
        component: [
          'Content section with a title header and optional action element. Used to organize screen content into labeled groups.',
          '',
          '### Anatomy',
          '- Title (h3 typography)',
          '- Optional action element (button, link)',
          '- Children content',
          '',
          '### Import',
          '```tsx',
          "import { Section } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<SectionProps>;

export const Playground: Story = {
  args: { title: 'Recent Entries' },
  render: (args) => <SectionPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const WithAction: Story = {
  name: 'With Action',
  render: () => <SectionWithAction />,
  parameters: { docs: { source: { code: withActionSource } } },
};

export const MultipleSections: Story = {
  name: 'Multiple Sections',
  render: () => <SectionMultipleSections />,
  parameters: { docs: { source: { code: multipleSectionsSource } } },
};

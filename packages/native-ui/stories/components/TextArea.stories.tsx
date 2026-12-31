import type { Meta, StoryObj } from '@storybook/react';
import { TextArea } from '../../src/components/TextArea';
import type { TextAreaProps } from '../../src/components/TextArea';
import { TextAreaPlayground } from '../examples/TextArea/Playground';
import { TextAreaDefault } from '../examples/TextArea/Default';
import { TextAreaDifferentHeights } from '../examples/TextArea/DifferentHeights';
import { TextAreaWithError } from '../examples/TextArea/WithError';
import playgroundSource from '../examples/TextArea/Playground.tsx?raw';
import defaultSource from '../examples/TextArea/Default.tsx?raw';
import differentHeightsSource from '../examples/TextArea/DifferentHeights.tsx?raw';
import withErrorSource from '../examples/TextArea/WithError.tsx?raw';

const meta: Meta<TextAreaProps> = {
  title: 'Components/TextArea',
  component: TextArea,
  parameters: {
    docs: {
      description: {
        component: [
          'Multiline text input for longer content. Extends `TextInputProps` with `multiline` always enabled.',
          '',
          '### Props',
          '- `lines` - Lines of text it has room for (default: 4). With more it grows, or scrolls on web',
          '- `label` - Label above the input',
          '- `error` - Error message below',
          '- `required` - Adds * to label',
          '',
          '### When to use',
          '- Notes, descriptions, comments',
          '- Any free-form text longer than a single line',
          '',
          '### When NOT to use',
          '- Single-line inputs → use `Input`',
          '- Rich text editing → not supported',
          '',
          '### Import',
          '```tsx',
          "import { TextArea } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    error: { control: 'text' },
    required: { control: 'boolean' },
    lines: { control: { type: 'number', min: 2, max: 12 } },
    onChangeText: { action: 'onChangeText' },
  },
};

export default meta;
type Story = StoryObj<TextAreaProps>;

export const Playground: Story = {
  args: {
    label: 'Description',
    placeholder: 'Enter a detailed description...',
    lines: 4,
    required: false,
    error: '',
  },
  render: (args) => <TextAreaPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const Default: Story = {
  render: () => <TextAreaDefault />,
  parameters: { docs: { source: { code: defaultSource } } },
};

export const DifferentHeights: Story = {
  name: 'Different Line Counts',
  render: () => <TextAreaDifferentHeights />,
  parameters: { docs: { source: { code: differentHeightsSource } } },
};

export const WithError: Story = {
  name: 'Error State',
  render: () => <TextAreaWithError />,
  parameters: { docs: { source: { code: withErrorSource } } },
};

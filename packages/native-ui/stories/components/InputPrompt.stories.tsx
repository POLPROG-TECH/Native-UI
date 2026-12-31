import { fn } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react';
import { InputPrompt } from '../../src/components/InputPrompt';
import type { InputPromptProps } from '../../src/components/InputPrompt';
import { InputPromptPlayground } from '../examples/InputPrompt/Playground';
import { InputPromptDefault } from '../examples/InputPrompt/Default';
import { InputPromptWithMessage } from '../examples/InputPrompt/WithMessage';
import { InputPromptNumericInput } from '../examples/InputPrompt/NumericInput';
import { InputPromptCustomLabels } from '../examples/InputPrompt/CustomLabels';
import { InputPromptHidden } from '../examples/InputPrompt/Hidden';
import playgroundSource from '../examples/InputPrompt/Playground.tsx?raw';
import defaultSource from '../examples/InputPrompt/Default.tsx?raw';
import withMessageSource from '../examples/InputPrompt/WithMessage.tsx?raw';
import numericInputSource from '../examples/InputPrompt/NumericInput.tsx?raw';
import customLabelsSource from '../examples/InputPrompt/CustomLabels.tsx?raw';
import hiddenSource from '../examples/InputPrompt/Hidden.tsx?raw';

const meta: Meta<InputPromptProps> = {
  title: 'Components/InputPrompt',
  tags: ['native-only'],
  component: InputPrompt,
  parameters: {
    docs: {
      description: {
        component: [
          'Cross-platform text-input prompt. Uses the system `Alert.prompt` on iOS and falls back to a custom `Modal` with a `TextInput` on Android/web.',
          '',
          '> **Storybook note:** In the web Storybook context, the Android/web fallback (custom Modal) is always shown. On iOS devices the native prompt will be used instead.',
          '',
          '### Features',
          '- Native iOS prompt via `Alert.prompt`',
          '- Custom modal fallback for Android & web',
          '- Configurable keyboard type (default, decimal-pad, numeric)',
          '- Customizable submit/cancel labels',
          '',
          '### When to use',
          '- Quick single-value input (rename, set amount, add note)',
          '- When a full form screen would be overkill',
          '',
          '### Import',
          '```tsx',
          "import { InputPrompt } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    visible: { control: 'boolean', description: 'Whether the prompt is visible' },
    title: { control: 'text', description: 'Prompt title' },
    message: { control: 'text', description: 'Optional message below title' },
    placeholder: { control: 'text', description: 'Input placeholder text' },
    keyboardType: {
      control: 'select',
      options: ['default', 'decimal-pad', 'numeric'],
      description: 'Keyboard type for the input',
    },
    submitLabel: { control: 'text', description: 'Submit button label' },
    cancelLabel: { control: 'text', description: 'Cancel button label' },
    onSubmit: { action: 'onSubmit' },
    onCancel: { action: 'onCancel' },
  },
};

export default meta;
type Story = StoryObj<InputPromptProps>;

export const Playground: Story = {
  args: {
    visible: true,
    title: 'Rename Item',
    placeholder: 'Enter new name',
    onSubmit: fn(),
    onCancel: fn(),
  },
  render: (args) => <InputPromptPlayground key={String(args.visible)} {...args} />,
  parameters: {
    docs: {
      source: { code: playgroundSource },
      /* The open prompt covers its whole window, so on the docs page it gets a frame of its own. */
      story: { inline: false, height: '420px' },
    },
  },
};

export const Default: Story = {
  render: () => <InputPromptDefault />,
  parameters: { docs: { source: { code: defaultSource } } },
};

export const WithMessage: Story = {
  name: 'With Message',
  render: () => <InputPromptWithMessage />,
  parameters: { docs: { source: { code: withMessageSource } } },
};

export const NumericInput: Story = {
  name: 'Numeric Input',
  render: () => <InputPromptNumericInput />,
  parameters: { docs: { source: { code: numericInputSource } } },
};

export const CustomLabels: Story = {
  name: 'Custom Labels',
  render: () => <InputPromptCustomLabels />,
  parameters: { docs: { source: { code: customLabelsSource } } },
};

export const Hidden: Story = {
  name: 'Hidden (visible=false)',
  render: () => <InputPromptHidden />,
  parameters: { docs: { source: { code: hiddenSource } } },
};

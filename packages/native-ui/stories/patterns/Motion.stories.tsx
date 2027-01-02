import type { Meta, StoryObj } from '@storybook/react';
import { MotionCharacters } from '../examples/Motion/Characters';
import { MotionTuning } from '../examples/Motion/Tuning';
import charactersSource from '../examples/Motion/Characters.tsx?raw';
import tuningSource from '../examples/Motion/Tuning.tsx?raw';

const meta: Meta = {
  title: 'Patterns/Motion',
  parameters: {
    docs: {
      description: {
        component: [
          'One setting of the provider gives all components the same character of motion.',
          '',
          "- `motion: 'calm' | 'balanced' | 'lively'` chooses how much everything bounces",
          '- `motion: { speed, bounce }` tunes it with numbers, for all moves or for one kind',
          '- `reduceAnimations: true` turns everything off',
          '',
          'The guide **Motion** describes every move and every token.',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Characters: Story = {
  name: 'Calm, balanced, lively',
  parameters: {
    docs: {
      source: { code: charactersSource },
      description: { story: 'The same controls three times. Press, slide and count to compare.' },
    },
  },
  render: () => <MotionCharacters />,
};

export const Tuning: Story = {
  name: 'Speed and bounce',
  parameters: {
    docs: {
      source: { code: tuningSource },
      description: {
        story: 'Both numbers change every component below them at once, dialogs included.',
      },
    },
  },
  render: () => <MotionTuning />,
};

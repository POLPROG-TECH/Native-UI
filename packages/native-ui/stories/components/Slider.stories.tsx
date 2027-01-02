import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { Slider, type SliderProps } from '../../src/components/Slider';
import { SliderPlayground } from '../examples/Slider/Playground';
import { SliderContinuous } from '../examples/Slider/Continuous';
import { SliderDisabled } from '../examples/Slider/Disabled';
import { SliderShowValue } from '../examples/Slider/ShowValue';
import playgroundSource from '../examples/Slider/Playground.tsx?raw';
import continuousSource from '../examples/Slider/Continuous.tsx?raw';
import disabledSource from '../examples/Slider/Disabled.tsx?raw';
import showValueSource from '../examples/Slider/ShowValue.tsx?raw';

const meta: Meta<SliderProps> = {
  id: 'components-slider',
  title: 'Components/Selection/Slider',
  component: Slider,
  parameters: {
    docs: {
      description: {
        component: [
          'Picks a number from a range by dragging a thumb along a track. A tap on the track moves the value to that point; a vertical swipe that starts on the slider scrolls the page and leaves the value alone.',
          '',
          '### Accessibility',
          '- Exposed as an `adjustable` (web: `slider`) with its range, value and the text from `formatValue`.',
          '- Screen readers change it with the increment and decrement gestures; one gesture moves one `step`, or 10% of the range for a continuous slider.',
          '- `accessibilityLabel` is required: a slider has no visible text of its own.',
          '- On web it takes keyboard focus: arrows move one step, Home and End jump to the bounds.',
          '',
          '### Theming',
          'Track height, thumb size and colors come from `components.slider` and can be overridden in `NativeUIProvider`.',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj<SliderProps>;

export const Playground: Story = {
  render: () => <SliderPlayground />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const slider = canvas.getByRole('slider', { name: 'Volume' });

    await expect(slider).toHaveAttribute('aria-valuenow', '40');

    slider.focus();
    await userEvent.keyboard('{ArrowUp}{ArrowUp}');

    await expect(slider).toHaveAttribute('aria-valuenow', '50');
    await expect(canvas.getByText('Volume: 50%')).toBeVisible();

    await userEvent.keyboard('{End}');

    await expect(slider).toHaveAttribute('aria-valuetext', '100%');
  },
};

export const Continuous: Story = {
  render: () => <SliderContinuous />,
  parameters: { docs: { source: { code: continuousSource } } },
};

export const Disabled: Story = {
  render: () => <SliderDisabled />,
  parameters: { docs: { source: { code: disabledSource } } },
};

export const ShowValue: Story = {
  name: 'Value above the thumb',
  parameters: {
    docs: {
      source: { code: showValueSource },
      description: {
        story:
          '`showValue` shows the text of `formatValue` above the thumb while a finger holds it, so the finger never covers the number.',
      },
    },
  },
  render: () => <SliderShowValue />,
};

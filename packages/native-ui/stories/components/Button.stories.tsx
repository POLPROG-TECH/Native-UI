import type { Meta, StoryObj } from '@storybook/react';
import { within, userEvent, expect, fn } from 'storybook/test';
import { Button } from '../../src/components/Button';
import type { ButtonProps } from '../../src/components/Button';
import { ButtonPlayground } from '../examples/Button/Playground';
import { ButtonAllVariants } from '../examples/Button/AllVariants';
import { ButtonSizes } from '../examples/Button/Sizes';
import { ButtonFullWidth } from '../examples/Button/FullWidth';
import { ButtonStates } from '../examples/Button/States';
import { ButtonWithIcon } from '../examples/Button/WithIcon';
import { ButtonSizeComparison } from '../examples/Button/SizeComparison';
import { ButtonInFormContext } from '../examples/Button/InFormContext';
import { ButtonWithGlow } from '../examples/Button/WithGlow';
import { ButtonRTL } from '../examples/Button/RTL';
import { ButtonLocalized } from '../examples/Button/Localized';
import { ButtonLongContent } from '../examples/Button/LongContent';
import { ButtonHighContrastPreview } from '../examples/Button/HighContrastPreview';
import playgroundSource from '../examples/Button/Playground.tsx?raw';
import allVariantsSource from '../examples/Button/AllVariants.tsx?raw';
import sizesSource from '../examples/Button/Sizes.tsx?raw';
import fullWidthSource from '../examples/Button/FullWidth.tsx?raw';
import statesSource from '../examples/Button/States.tsx?raw';
import withIconSource from '../examples/Button/WithIcon.tsx?raw';
import sizeComparisonSource from '../examples/Button/SizeComparison.tsx?raw';
import inFormContextSource from '../examples/Button/InFormContext.tsx?raw';
import withGlowSource from '../examples/Button/WithGlow.tsx?raw';
import rTLSource from '../examples/Button/RTL.tsx?raw';
import localizedSource from '../examples/Button/Localized.tsx?raw';
import longContentSource from '../examples/Button/LongContent.tsx?raw';
import highContrastPreviewSource from '../examples/Button/HighContrastPreview.tsx?raw';

const meta: Meta<ButtonProps> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: [
          'Primary interactive element for triggering actions. Supports 5 visual variants, 3 sizes, loading state, and optional leading icon.',
          '',
          '### Variants',
          '| Variant | Use case |',
          '|---|---|',
          '| `primary` | Main actions (Submit, Save, Continue) |',
          '| `secondary` | Supporting actions with less emphasis |',
          '| `outline` | Bordered button for secondary actions |',
          '| `ghost` | Minimal emphasis (Cancel, Close) |',
          '| `danger` | Destructive actions (Delete, Remove) |',
          '',
          '### Accessibility',
          '- `accessibilityRole="button"` is set automatically',
          '- `accessibilityState.disabled` is set when disabled or loading',
          '- Uses `accessibilityLabel` from `title` by default',
          '- Haptic feedback on press (when configured)',
        ].join('\n'),
      },
    },
    guidelines: {
      do: [
        'Use one `primary` button per view: the most important action',
        'Pair `primary` + `ghost` in form footers (Save / Cancel)',
        'Use `danger` for destructive actions that cannot be undone',
        'Wrap long labels with `fullWidth` to keep layout predictable',
      ],
      dont: [
        'Stack two `primary` buttons: decision paralysis and visual noise',
        'Use `danger` for mere "discard changes"; reserve it for real deletion',
        'Disable a `primary` button as validation feedback; show an inline error instead',
        'Hardcode colours via style overrides; go through `preset` or `customAccent`',
      ],
    },
    a11y: {
      options: {
        rules: {
          'button-name': { enabled: true },
          'focus-order-semantics': { enabled: true },
        },
      },
    },
  },
  argTypes: {
    title: { control: 'text', description: 'Button label text' },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
      description: 'Visual variant',
    },
    size: { control: 'select', options: ['sm', 'md', 'lg'], description: 'Button size' },
    disabled: { control: 'boolean', description: 'Disabled state' },
    loading: { control: 'boolean', description: 'Shows spinner, hides label' },
    fullWidth: { control: 'boolean', description: 'Expand to 100% width' },
    onPress: { action: 'pressed', description: 'Press handler' },
  },
};

export default meta;
type Story = StoryObj<ButtonProps>;

export const Playground: Story = {
  args: {
    title: 'Click Me',
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
    fullWidth: false,
    onPress: fn(),
  },
  render: (args) => <ButtonPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Click Me' });
    await expect(button).toBeInTheDocument();
    await userEvent.click(button);
    await expect(args.onPress).toHaveBeenCalled();
  },
};

export const AllVariants: Story = {
  name: 'All Variants',
  render: () => <ButtonAllVariants />,
  parameters: { docs: { source: { code: allVariantsSource } } },
};

export const Sizes: Story = {
  name: 'All Sizes',
  render: () => <ButtonSizes />,
  parameters: { docs: { source: { code: sizesSource } } },
};

export const FullWidth: Story = {
  name: 'Full Width',
  render: () => <ButtonFullWidth />,
  parameters: { docs: { source: { code: fullWidthSource } } },
};

export const States: Story = {
  name: 'States',
  render: () => <ButtonStates />,
  parameters: { docs: { source: { code: statesSource } } },
};

export const WithIcon: Story = {
  name: 'With Icon',
  render: () => <ButtonWithIcon />,
  parameters: { docs: { source: { code: withIconSource } } },
};

export const SizeComparison: Story = {
  name: 'All Sizes × All Variants',
  render: () => <ButtonSizeComparison />,
  parameters: { docs: { source: { code: sizeComparisonSource } } },
};

export const InFormContext: Story = {
  name: 'Form Footer Pattern',
  render: () => <ButtonInFormContext />,
  parameters: { docs: { source: { code: inFormContextSource } } },
};

export const WithGlow: Story = {
  name: 'Glow (accent shadow)',
  parameters: {
    docs: {
      source: { code: withGlowSource },
      description: {
        story:
          'The `glow` prop adds a themed colored shadow useful for primary CTAs. Pass `true` to glow with the variant accent (primary / error) or any CSS color string.',
      },
    },
  },
  render: () => <ButtonWithGlow />,
};

/**
 * Renders in RTL by forcing the story root's `direction: rtl`. Confirms
 * icon + label swap sides correctly and tap-targets stay symmetric.
 */
export const RTL: Story = {
  name: 'RTL (Arabic)',
  parameters: {
    docs: {
      source: { code: rTLSource },
      description: {
        story:
          'Right-to-left composition. In production, `I18nManager.forceRTL(true)` flips the whole app; Storybook previews by setting CSS `direction: rtl` on the story root so layout-only assertions still hold.',
      },
    },
  },
  render: () => <ButtonRTL />,
};

/**
 * Polish strings are the stress-test for every layout: "Anuluj" vs
 * "Kontynuuj", "Ustawienia prywatności" - longer than their English
 * counterparts. Use this story to spot truncation bugs.
 */
export const Localized: Story = {
  name: 'Localized copy (EN · PL · DE)',
  parameters: {
    docs: {
      source: { code: localizedSource },
      description: {
        story:
          'Same layout, three locales. German typically overflows first; keep `fullWidth` or min-width tokens in mind when designing buttons for i18n-heavy UIs.',
      },
    },
  },
  render: () => <ButtonLocalized />,
};

/**
 * Edge-case content. A professional design system has to survive users
 * typing paragraphs into a "title" prop. Confirm visually that:
 *  - `md` size still renders a single-line button when within container
 *  - Long content does not push surrounding layout
 *  - `numberOfLines={1}` is applied internally when appropriate
 */
export const LongContent: Story = {
  name: 'Long content (truncation)',
  render: () => <ButtonLongContent />,
  parameters: { docs: { source: { code: longContentSource } } },
};

/**
 * High-contrast preview. Use the story with "Contrast" in the Appearance
 * menu set to **High contrast** to compare the text and feedback colors.
 */
export const HighContrastPreview: Story = {
  name: 'High contrast (use Appearance menu)',
  parameters: {
    docs: {
      source: { code: highContrastPreviewSource },
      description: {
        story:
          'Set **Contrast** in the **Appearance** menu to "High contrast" to see how buttons adapt. All five variants remain keyboard-focusable with visible focus rings.',
      },
    },
  },
  render: () => <ButtonHighContrastPreview />,
};

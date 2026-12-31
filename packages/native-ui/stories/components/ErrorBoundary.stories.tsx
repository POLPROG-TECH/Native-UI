import type { Meta, StoryObj } from '@storybook/react';
import { ErrorBoundary } from '../../src/components/ErrorBoundary';
import type { ErrorBoundaryProps } from '../../src/components/ErrorBoundary';
import { ErrorBoundaryPlayground } from '../examples/ErrorBoundary/Playground';
import { ErrorBoundaryDefaultFallback } from '../examples/ErrorBoundary/DefaultFallback';
import { ErrorBoundaryCustomFallbackIcon } from '../examples/ErrorBoundary/CustomFallbackIcon';
import { ErrorBoundaryCustomFallbackNode } from '../examples/ErrorBoundary/CustomFallbackNode';
import { ErrorBoundaryRenderFallback } from '../examples/ErrorBoundary/RenderFallback';
import { ErrorBoundaryResetKeys } from '../examples/ErrorBoundary/ResetKeys';
import { ErrorBoundaryHOCPattern } from '../examples/ErrorBoundary/HOCPattern';
import playgroundSource from '../examples/ErrorBoundary/Playground.tsx?raw';
import defaultFallbackSource from '../examples/ErrorBoundary/DefaultFallback.tsx?raw';
import customFallbackIconSource from '../examples/ErrorBoundary/CustomFallbackIcon.tsx?raw';
import customFallbackNodeSource from '../examples/ErrorBoundary/CustomFallbackNode.tsx?raw';
import renderFallbackSource from '../examples/ErrorBoundary/RenderFallback.tsx?raw';
import resetKeysSource from '../examples/ErrorBoundary/ResetKeys.tsx?raw';
import hOCPatternSource from '../examples/ErrorBoundary/HOCPattern.tsx?raw';

const meta: Meta<ErrorBoundaryProps> = {
  title: 'Components/ErrorBoundary',
  component: ErrorBoundary,
  parameters: {
    docs: {
      description: {
        component: [
          'Generic render-time error boundary. Catches exceptions thrown by descendants and shows a fallback UI with a reset button. Pair with the `withErrorBoundary` HOC for per-feature isolation.',
          '',
          '### Props',
          '- `onError(error, info)` - forward into Sentry / Crashlytics / custom reporter. The library stays reporter-agnostic.',
          '- `fallback` - static fallback node. Takes precedence when provided.',
          '- `renderFallback(error, reset, info)` - render-prop fallback for full control.',
          '- `resetKeys` - re-run the subtree when any value in the array changes (same contract as `react-error-boundary`).',
          '',
          '### Import',
          '```tsx',
          "import { ErrorBoundary, withErrorBoundary } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj<ErrorBoundaryProps>;

export const Playground: Story = {
  render: (args) => <ErrorBoundaryPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const DefaultFallback: Story = {
  name: 'Default Fallback',
  render: () => <ErrorBoundaryDefaultFallback />,
  parameters: { docs: { source: { code: defaultFallbackSource } } },
};

export const CustomFallbackIcon: Story = {
  name: 'Custom `fallbackIcon` render function',
  render: () => <ErrorBoundaryCustomFallbackIcon />,
  parameters: { docs: { source: { code: customFallbackIconSource } } },
};

export const CustomFallbackNode: Story = {
  name: 'Static `fallback` prop',
  render: () => <ErrorBoundaryCustomFallbackNode />,
  parameters: { docs: { source: { code: customFallbackNodeSource } } },
};

export const RenderFallback: Story = {
  name: 'Render-prop fallback (with retry)',
  render: () => <ErrorBoundaryRenderFallback />,
  parameters: { docs: { source: { code: renderFallbackSource } } },
};

export const ResetKeys: Story = {
  name: 'Automatic reset via `resetKeys`',
  render: () => <ErrorBoundaryResetKeys />,
  parameters: { docs: { source: { code: resetKeysSource } } },
};

export const HOCPattern: Story = {
  name: 'withErrorBoundary HOC',
  render: () => <ErrorBoundaryHOCPattern />,
  parameters: { docs: { source: { code: hOCPatternSource } } },
};

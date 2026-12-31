import type { Meta, StoryObj } from '@storybook/react';
import { WebCompatibilityAllPrimitives } from '../examples/WebCompatibility/AllPrimitives';
import { WebCompatibilityFormComponents } from '../examples/WebCompatibility/FormComponents';
import { WebCompatibilityDisplayComponents } from '../examples/WebCompatibility/DisplayComponents';
import allPrimitivesSource from '../examples/WebCompatibility/AllPrimitives.tsx?raw';
import formComponentsSource from '../examples/WebCompatibility/FormComponents.tsx?raw';
import displayComponentsSource from '../examples/WebCompatibility/DisplayComponents.tsx?raw';

const meta: Meta = {
  title: 'Patterns/Web Compatibility',
  parameters: {
    docs: {
      description: {
        component: [
          'Verifies every native-ui primitive and major component renders correctly on **react-native-web**,',
          'which is the rendering engine Storybook uses.',
          '',
          'If you can see all sections below without errors, the library is fully web-compatible.',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const AllPrimitives: Story = {
  name: 'Primitives',
  render: () => <WebCompatibilityAllPrimitives />,
  parameters: { docs: { source: { code: allPrimitivesSource } } },
};

export const FormComponents: Story = {
  name: 'Form Components',
  render: () => <WebCompatibilityFormComponents />,
  parameters: { docs: { source: { code: formComponentsSource } } },
};

export const DisplayComponents: Story = {
  name: 'Display Components',
  render: () => <WebCompatibilityDisplayComponents />,
  parameters: { docs: { source: { code: displayComponentsSource } } },
};

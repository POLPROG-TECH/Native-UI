import { PROP_KIND } from './componentProps.mjs';

const quoted = (text) => `'${text}'`;

const CONTROLS = {
  [PROP_KIND.boolean]: () => "{ control: 'boolean' }",
  [PROP_KIND.number]: () => "{ control: 'number' }",
  [PROP_KIND.text]: () => "{ control: 'text' }",
  [PROP_KIND.choice]: ({ options }) =>
    `{ control: 'select', options: [${options.map(quoted).join(', ')}] }`,
  [PROP_KIND.callback]: ({ name }) => `{ action: '${name}' }`,
};

function argTypes(props) {
  return props
    .filter(({ kind }) => kind in CONTROLS)
    .map((prop) => `    ${prop.name}: ${CONTROLS[prop.kind](prop)},`)
    .join('\n');
}

export function storyStub({ name, group, sourcePath, props }) {
  return `import type { Meta, StoryObj } from '@storybook/react';
import { ${name} } from '${sourcePath}';
import type { ${name}Props } from '${sourcePath}';
import { ${name}Playground } from '../examples/${name}/Playground';
import playgroundSource from '../examples/${name}/Playground.tsx?raw';

const meta: Meta<${name}Props> = {
  id: '${`${group}-${name}`.toLowerCase()}',
  title: '${group}/${name}',
  component: ${name},
  parameters: {
    docs: {
      description: {
        component: 'Generated story stub. Add a description and real variants.',
      },
    },
  },
  argTypes: {
${argTypes(props)}
  },
};

export default meta;
type Story = StoryObj<${name}Props>;

export const Playground: Story = {
  args: {},
  render: (args) => <${name}Playground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};
`;
}

export function exampleStub({ name }) {
  return `import { ${name} } from '@polprog/native-ui';
import type { ${name}Props } from '@polprog/native-ui';

export function ${name}Playground(props: ${name}Props) {
  return <${name} {...props} />;
}
`;
}

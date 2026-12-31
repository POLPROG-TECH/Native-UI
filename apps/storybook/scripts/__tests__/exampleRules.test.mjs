import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  FORMS,
  LIBRARY,
  findDescriptionProblems,
  findExampleProblems,
  findStoryProblems,
} from '../shared/exampleRules.mjs';
import { readInstallCommands } from '../shared/storyExamples.mjs';

const EXAMPLE_PATH = '../examples/Card/Playground';

const EXAMPLE = [
  "import { Card, type CardProps } from '@polprog/native-ui';",
  "export function CardPlayground({ size = 'compact', ...props }: Partial<CardProps>) {",
  '  return <Card size={size} padded {...props}>Content</Card>;',
  '}',
].join('\n');

const PUBLIC_NAMES = new Map([
  [LIBRARY, new Set(['Button', 'Card', 'CardProps'])],
  [FORMS, new Set(['useForm'])],
]);

function exampleProblems(text, options = {}) {
  return findExampleProblems(text, {
    isGuide: false,
    installed: new Set(),
    publicNames: PUBLIC_NAMES,
    ...options,
  });
}

function storyFile({ args = '{}', render = '<CardPlayground {...args} />', code = 'source' } = {}) {
  return [
    `import { CardPlayground } from '${EXAMPLE_PATH}';`,
    "import { Card } from '../../src/components/Card';",
    `import source from '${EXAMPLE_PATH}?raw';`,
    "const meta = { title: 'Components/Card' };",
    'export default meta;',
    'export const Playground: Story = {',
    `  args: ${args},`,
    `  render: (args) => ${render},`,
    `  parameters: { docs: { source: { code: ${code} } } },`,
    '};',
  ].join('\n');
}

function storyProblems(options, examples = [[EXAMPLE_PATH, EXAMPLE]]) {
  return findStoryProblems(storyFile(options), new Map(examples));
}

describe('findStoryProblems', () => {
  describe('GIVEN a story that renders and copies the same module', () => {
    describe('WHEN its args match what the module shows', () => {
      it('THEN there is no problem', () => {
        assert.deepEqual(storyProblems({ args: "{ size: 'compact', padded: true }" }), []);
      });
    });

    describe('WHEN an arg changes the preview but not the copied file', () => {
      it('THEN the arg is reported', () => {
        assert.match(storyProblems({ args: "{ size: 'spacious' }" })[0], /size="spacious"/);
      });
    });
  });

  describe('GIVEN a story that renders a component directly', () => {
    describe('WHEN it is checked', () => {
      it('THEN the difference between preview and copy is reported', () => {
        assert.match(storyProblems({ render: '<Card>Other</Card>' })[0], /renders something else/);
      });
    });
  });

  describe('GIVEN a story whose code is typed in by hand', () => {
    describe('WHEN it is checked', () => {
      it('THEN the missing module is reported', () => {
        assert.match(storyProblems({ code: "'<Card />'" })[0], /not an example module/);
      });
    });
  });

  describe('GIVEN a story whose example was removed', () => {
    describe('WHEN it is checked', () => {
      it('THEN the missing file is reported', () => {
        assert.match(storyProblems({}, [])[0], /does not exist/);
      });
    });
  });

  describe('GIVEN render and code set once for all stories of a file', () => {
    describe('WHEN a story adds nothing of its own', () => {
      it('THEN it inherits both', () => {
        const text = [
          `import { CardPlayground } from '${EXAMPLE_PATH}';`,
          `import source from '${EXAMPLE_PATH}?raw';`,
          'const meta = preview.meta({',
          '  parameters: { docs: { source: { code: source } } },',
          '  render: () => <CardPlayground />,',
          '});',
          'export const Default = meta.story({});',
        ].join('\n');

        assert.deepEqual(findStoryProblems(text, new Map([[EXAMPLE_PATH, EXAMPLE]])), []);
      });
    });
  });
});

describe('findExampleProblems', () => {
  describe('GIVEN a module a reader can use', () => {
    describe('WHEN it is checked', () => {
      it('THEN there is no problem', () => {
        assert.deepEqual(exampleProblems(EXAMPLE), []);
      });
    });
  });

  describe('GIVEN a module that needs Storybook', () => {
    describe('WHEN it is checked', () => {
      it('THEN the import is reported', () => {
        const text = `import { fn } from 'storybook/test';\n${EXAMPLE}`;

        assert.match(exampleProblems(text)[0], /imports storybook\/test/);
      });
    });
  });

  describe('GIVEN a module that uses the forms entry', () => {
    describe('WHEN the entry exports the name', () => {
      it('THEN there is no problem', () => {
        assert.deepEqual(exampleProblems(`import { useForm } from '${FORMS}';\n${EXAMPLE}`), []);
      });
    });

    describe('WHEN only the root exports the name', () => {
      it('THEN the name is reported for that entry', () => {
        assert.deepEqual(exampleProblems(`import { Button } from '${FORMS}';\n${EXAMPLE}`), [
          `Button is not exported by ${FORMS}`,
        ]);
      });
    });

    describe('WHEN the root is asked for a name of that entry', () => {
      it('THEN the original name is reported, not the local one', () => {
        const text = `import { useForm as useLogin } from '${LIBRARY}';\n${EXAMPLE}`;

        assert.deepEqual(exampleProblems(text), [`useForm is not exported by ${LIBRARY}`]);
      });
    });
  });

  describe('GIVEN a module that imports an optional package', () => {
    const text = `import { z } from 'zod/v4';\n${EXAMPLE}`;

    describe('WHEN its page names the install command', () => {
      it('THEN there is no problem', () => {
        assert.deepEqual(exampleProblems(text, { installed: new Set(['zod']) }), []);
      });
    });

    describe('WHEN its page names the command of another package', () => {
      it('THEN the import and the missing command are reported', () => {
        const [problem] = exampleProblems(text, { installed: new Set(['react-hook-form']) });

        assert.match(problem, /^imports zod\/v4, .*npm install zod/);
      });
    });
  });

  describe('GIVEN a callback that does nothing', () => {
    describe('WHEN the module is checked', () => {
      it('THEN its line is reported', () => {
        const text = 'export const A = () => <Button title="Save" onPress={() => {}} />;';

        assert.deepEqual(exampleProblems(text), ['line 1: the callback does nothing']);
      });
    });
  });

  describe('GIVEN a module that uses the safe area', () => {
    describe('WHEN a guide shows it', () => {
      it('THEN the import is allowed there and nowhere else', () => {
        const text = `import { SafeAreaProvider } from 'react-native-safe-area-context';\n${EXAMPLE}`;

        assert.deepEqual(exampleProblems(text, { isGuide: true }), []);
        assert.equal(exampleProblems(text).length, 1);
      });
    });
  });

  describe('GIVEN a module with two components', () => {
    describe('WHEN it is checked', () => {
      it('THEN the second export is reported and types are not counted', () => {
        const text = `${EXAMPLE}\nexport interface Extra {}\nexport function Second() { return null; }`;

        assert.deepEqual(exampleProblems(text), ['exports 2 names instead of one component']);
      });
    });
  });
});

describe('findDescriptionProblems', () => {
  function descriptionOf(...lines) {
    return `const text = [${lines.map((line) => JSON.stringify(line)).join(', ')}].join('\\n');`;
  }

  describe('GIVEN a description with an import line', () => {
    describe('WHEN the name is public', () => {
      it('THEN there is no problem', () => {
        const text = descriptionOf('```tsx', "import { Card } from '@polprog/native-ui';", '```');

        assert.deepEqual(findDescriptionProblems(text, PUBLIC_NAMES), []);
      });
    });

    describe('WHEN the name is not exported', () => {
      it('THEN the name is reported', () => {
        const text = descriptionOf('```tsx', "import { Stack } from '@polprog/native-ui';", '```');

        assert.match(findDescriptionProblems(text, PUBLIC_NAMES)[0], /^Stack is not exported/);
      });
    });
  });

  describe('GIVEN a description with a piece of JSX', () => {
    describe('WHEN it is checked', () => {
      it('THEN the snippet is reported', () => {
        const text = descriptionOf('```tsx', '<Card />', '```');

        assert.match(
          findDescriptionProblems(text, PUBLIC_NAMES)[0],
          /outside an example: <Card \/>/,
        );
      });
    });
  });

  describe('GIVEN import names listed for the docs header', () => {
    describe('WHEN one of them is not public', () => {
      it('THEN it is reported without the type keyword', () => {
        const text = "const meta = { parameters: { publicApi: { imports: ['type Slot'] } } };";

        assert.match(findDescriptionProblems(text, PUBLIC_NAMES)[0], /^Slot is not exported/);
      });
    });
  });
});

describe('readInstallCommands', () => {
  describe('GIVEN descriptions of one line and of several lines', () => {
    describe('WHEN they name install commands', () => {
      it('THEN every package is found', () => {
        const text = [
          'const meta = { parameters: { docs: { description: {',
          "  component: ['Forms.', 'For Zod: `npm install zod`.'].join('\\n'),",
          '} } } };',
          'export const Other = { parameters: { docs: { description: {',
          "  story: 'Needs `npm install @hookform/resolvers`',",
          '} } } };',
        ].join('\n');

        assert.deepEqual([...readInstallCommands(text)], ['zod', '@hookform/resolvers']);
      });
    });

    describe('WHEN the command is outside a description', () => {
      it('THEN it does not count', () => {
        assert.equal(
          readInstallCommands("/* npm install zod */ const a = 'npm install zod';").size,
          0,
        );
      });
    });
  });
});

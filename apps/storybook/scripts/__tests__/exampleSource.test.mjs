import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { importTypeScript } from '../shared/importTypeScript.mjs';

const { sourceWithArgs } = await importTypeScript(
  new URL('../../.storybook/docs/exampleSource.ts', import.meta.url),
);

const EXAMPLE = [
  "import { Button, type ButtonProps } from '@polprog/native-ui';",
  '',
  'export function ButtonPlayground(props: Partial<ButtonProps>) {',
  '  return <Button title="Save" {...props} />;',
  '}',
  '',
].join('\n');

const INITIAL_ARGS = { title: 'Save', variant: 'primary', disabled: false };

function addedLines(args) {
  return sourceWithArgs(EXAMPLE, INITIAL_ARGS, args).slice(EXAMPLE.length);
}

describe('sourceWithArgs', () => {
  describe('GIVEN a story whose controls were not touched', () => {
    describe('WHEN the code is shown', () => {
      it('THEN it is the example file, unchanged', () => {
        assert.equal(sourceWithArgs(EXAMPLE, INITIAL_ARGS, { ...INITIAL_ARGS }), EXAMPLE);
      });
    });
  });

  describe('GIVEN a control was changed', () => {
    describe('WHEN the code is shown', () => {
      it('THEN a default export passes only the changed props', () => {
        const added = addedLines({ ...INITIAL_ARGS, variant: 'danger', disabled: true });

        assert.equal(
          added,
          [
            '',
            'export default function Example() {',
            '  return <ButtonPlayground variant="danger" disabled />;',
            '}',
            '',
          ].join('\n'),
        );
      });
    });
  });

  describe('GIVEN a text that JSX quotes cannot hold', () => {
    describe('WHEN the code is shown', () => {
      it('THEN the prop is written as an expression', () => {
        const added = addedLines({ ...INITIAL_ARGS, title: 'Say "hi" & go' });

        assert.match(added, /title=\{"Say \\"hi\\" & go"\}/);
      });
    });
  });

  describe('GIVEN a prop that was cleared and a list that was edited', () => {
    describe('WHEN the code is shown', () => {
      it('THEN both are written as values', () => {
        const added = addedLines({
          title: undefined,
          variant: 'primary',
          disabled: false,
          edges: ['top'],
        });

        assert.match(added, /title=\{undefined\}/);
        assert.match(added, /edges=\{\["top"\]\}/);
      });
    });
  });

  describe('GIVEN args that hold a callback', () => {
    describe('WHEN the code is shown', () => {
      it('THEN the callback is left out', () => {
        assert.equal(
          sourceWithArgs(EXAMPLE, INITIAL_ARGS, { ...INITIAL_ARGS, onPress: () => 'pressed' }),
          EXAMPLE,
        );
      });
    });
  });

  describe('GIVEN more props than fit in one line', () => {
    describe('WHEN the code is shown', () => {
      it('THEN every prop gets a line of its own', () => {
        const added = addedLines({
          ...INITIAL_ARGS,
          title: 'A much longer label for the button',
          variant: 'secondary',
          accessibilityHint: 'Opens the next step of the form',
        });

        assert.match(added, /\n {6}variant="secondary"\n/);
        assert.ok(added.split('\n').every((line) => line.length <= 100));
      });
    });
  });
});

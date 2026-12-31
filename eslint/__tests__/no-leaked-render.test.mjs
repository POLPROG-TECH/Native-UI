import path from 'node:path';
import { describe, it } from 'node:test';
import tsparser from '@typescript-eslint/parser';
import { RuleTester } from 'eslint';
import { noLeakedRender } from '../no-leaked-render.mjs';

RuleTester.describe = describe;
RuleTester.it = it;

const LIBRARY = path.resolve(import.meta.dirname, '../../packages/native-ui');

/* The rule reads types, so its cases are linted as a file that joins the library's project. */
const tester = new RuleTester({
  languageOptions: {
    parser: tsparser,
    parserOptions: {
      projectService: { allowDefaultProject: ['*.tsx'], defaultProject: 'tsconfig.json' },
      tsconfigRootDir: LIBRARY,
      ecmaFeatures: { jsx: true },
    },
  },
});

function component(props, expression) {
  return {
    filename: path.join(LIBRARY, 'case.tsx'),
    code: `declare const Label: (props: { text?: unknown }) => null;
declare const props: ${props};
export const element = <>{${expression}}</>;`,
  };
}

const errors = [{ messageId: 'leak' }];

tester.run('no-leaked-render', noLeakedRender, {
  valid: [
    { name: 'a boolean', ...component('{ isOpen?: boolean }', 'props.isOpen && <Label />') },
    { name: 'a comparison', ...component('{ count: number }', 'props.count > 0 && <Label />') },
    { name: 'an object', ...component('{ item?: { id: number } }', 'props.item && <Label />') },
    {
      name: 'a name from a list without an empty one',
      ...component("{ size?: 'sm' | 'md' }", 'props.size && <Label />'),
    },
    {
      name: 'a text that decides between two results',
      ...component('{ label?: string }', 'props.label ? <Label /> : null'),
    },
    {
      name: 'a text that only decides about a prop',
      ...component('{ label?: string }', '<Label text={props.label && props.label.trim()} />'),
    },
  ],
  invalid: [
    { name: 'a text', ...component('{ label?: string }', 'props.label && <Label />'), errors },
    { name: 'a number', ...component('{ count: number }', 'props.count && <Label />'), errors },
    { name: 'an unknown value', ...component('{ item: any }', 'props.item && <Label />'), errors },
    {
      name: 'a text behind a boolean',
      ...component(
        '{ isOpen: boolean; label: string }',
        'props.isOpen && props.label && <Label />',
      ),
      errors,
    },
    {
      name: 'an element handed to a prop',
      ...component('{ count: number }', '<Label text={props.count && <Label />} />'),
      errors,
    },
  ],
});

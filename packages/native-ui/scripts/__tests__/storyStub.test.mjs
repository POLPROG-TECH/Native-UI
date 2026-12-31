import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import ts from 'typescript';
import { readComponentProps } from '../shared/componentProps.mjs';
import { exampleStub, storyStub } from '../shared/storyStub.mjs';
import { createVirtualProgram } from '../shared/virtualProgram.mjs';

const COMPONENT = '/library/src/components/Meter.tsx';
const VIEW = '/library/src/components/view.ts';

const FILES = new Map([
  [VIEW, 'export interface ViewProps { testID?: string }'],
  [
    COMPONENT,
    `import type { ViewProps } from './view';

export const METER_SIZE = { sm: 'sm', lg: 'lg' } as const;
export type MeterSize = (typeof METER_SIZE)[keyof typeof METER_SIZE];

export interface MeterProps extends ViewProps {
  /** Shown above the bar: keep it short. */
  title: string;
  value: number;
  isLoud?: boolean;
  size?: MeterSize;
  labels?: { min: string; max: string };
  onChange?: (value: number) => void;
}

export function Meter(props: MeterProps) {
  return props.title;
}
`,
  ],
]);

function readMeter(name = 'Meter') {
  const program = createVirtualProgram({
    virtual: FILES,
    options: { strict: true, noLib: true, types: [], jsx: ts.JsxEmit.ReactJSX },
  });

  return readComponentProps(program, COMPONENT, name);
}

describe('GIVEN a component with props of every kind', () => {
  describe('WHEN its props are read', () => {
    it('THEN each has its kind, and a named set of values lists its options', () => {
      assert.deepEqual(readMeter(), [
        { name: 'title', kind: 'text' },
        { name: 'value', kind: 'number' },
        { name: 'isLoud', kind: 'boolean' },
        { name: 'size', kind: 'choice', options: ['sm', 'lg'] },
        { name: 'labels', kind: 'other' },
        { name: 'onChange', kind: 'callback' },
      ]);
    });
  });

  describe('WHEN the stub of its story is written', () => {
    it('THEN every prop with a fitting control has one', () => {
      const story = storyStub({
        name: 'Meter',
        group: 'Components',
        sourcePath: '../../src/components/Meter',
        props: readMeter(),
      });

      assert.match(
        story,
        / {2}argTypes: \{\n {4}title: \{ control: 'text' \},\n {4}value: \{ control: 'number' \},\n {4}isLoud: \{ control: 'boolean' \},\n {4}size: \{ control: 'select', options: \['sm', 'lg'\] \},\n {4}onChange: \{ action: 'onChange' \},\n {2}\},/,
      );
    });

    it('THEN the story renders the example that readers copy', () => {
      assert.match(exampleStub({ name: 'Meter' }), /export function MeterPlayground\(/);
      assert.match(
        storyStub({ name: 'Meter', group: 'Components', sourcePath: '../Meter', props: [] }),
        /import \{ MeterPlayground \} from '\.\.\/examples\/Meter\/Playground';/,
      );
    });
  });
});

describe('GIVEN a file named after something it does not export', () => {
  describe('WHEN its props are read', () => {
    it('THEN there are none to write a story for', () => {
      assert.equal(readMeter('Gauge'), null);
    });
  });
});

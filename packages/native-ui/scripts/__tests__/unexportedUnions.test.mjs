import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import ts from 'typescript';
import { findUnexportedUnions, inlineUnions } from '../shared/unexportedUnions.mjs';

const SOURCE = `
const TONE = { warm: 'warm', cool: 'cool' } as const;
export type Tone = (typeof TONE)[keyof typeof TONE];
export type Size = 'sm' | 'md';
type Props = { size: Size };
`;

function compile(text) {
  const fileName = '/source.ts';
  const file = ts.createSourceFile(fileName, text, ts.ScriptTarget.ESNext, true);
  const program = ts.createProgram({
    rootNames: [fileName],
    options: { noLib: true, strict: true },
    host: {
      ...ts.createCompilerHost({}),
      getSourceFile: (name) => (name === fileName ? file : undefined),
      fileExists: (name) => name === fileName,
    },
  });

  return { checker: program.getTypeChecker(), sourceFiles: [program.getSourceFile(fileName)] };
}

describe('findUnexportedUnions', () => {
  describe('GIVEN a source with two unions and an object type', () => {
    describe('WHEN the package exports one of the unions', () => {
      it('THEN only the other union is listed, with its members sorted', () => {
        const unions = findUnexportedUnions({
          ts,
          ...compile(SOURCE),
          exportedNames: new Set(['Size']),
        });

        assert.deepEqual([...unions], [['Tone', '"cool" | "warm"']]);
      });
    });
  });
});

describe('inlineUnions', () => {
  const unions = new Map([['Tone', '"cool" | "warm"']]);

  describe('GIVEN a report that names an unexported union', () => {
    describe('WHEN the names are written out', () => {
      it('THEN a property, a qualified name and a list show the members', () => {
        assert.equal(inlineUnions('tone?: Tone;', unions), 'tone?: "cool" | "warm";');
        assert.equal(
          inlineUnions('(t: import("../x").Tone) => void', unions),
          '(t: "cool" | "warm") => void',
        );
        assert.equal(inlineUnions('tones: Tone[];', unions), 'tones: ("cool" | "warm")[];');
      });

      it('THEN a longer name that contains it stays', () => {
        assert.equal(inlineUnions('tone: BadgeTone;', unions), 'tone: BadgeTone;');
      });
    });
  });
});

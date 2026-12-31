import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { extractExamples, toModule } from '../shared/docExamples.mjs';

const FENCE = '```';

function markdown(...lines) {
  return lines.join('\n');
}

describe('GIVEN a guide with several code blocks', () => {
  describe('WHEN the examples are extracted', () => {
    it('THEN only TypeScript blocks are returned, with the line their code starts on', () => {
      const text = markdown(
        '# Guide',
        `${FENCE}bash`,
        'npm install',
        FENCE,
        `${FENCE}tsx`,
        '<Text />',
        FENCE,
        `${FENCE}ts`,
        'const a = 1;',
        FENCE,
      );

      const examples = extractExamples(text);

      assert.deepEqual(
        examples.map(({ line, extension, code }) => [line, extension, code]),
        [
          [6, 'tsx', '<Text />\n'],
          [9, 'ts', 'const a = 1;\n'],
        ],
      );
    });

    it('THEN a block marked as a fragment says so', () => {
      const text = markdown(`${FENCE}tsx fragment`, '<App>', FENCE, `${FENCE}tsx`, '<A />', FENCE);

      const fragments = extractExamples(text).map(({ fragment }) => fragment);

      assert.deepEqual(fragments, [true, false]);
    });
  });
});

describe('GIVEN an example without imports or exports', () => {
  describe('WHEN it is turned into a module', () => {
    it('THEN its names stay private to it', () => {
      assert.match(toModule('const a = 1;'), /export \{\};/);
    });
  });
});

describe('GIVEN an example that is a module already', () => {
  describe('WHEN it is turned into a module', () => {
    it('THEN it is left alone', () => {
      const code = "import { Text } from '@polprog/native-ui';\n";

      assert.equal(toModule(code), code);
    });
  });
});

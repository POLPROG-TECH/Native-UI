import assert from 'node:assert/strict';
import path from 'node:path';
import { describe, it } from 'node:test';
import { findAbsolutePaths, withRelativePaths } from '../shared/sourceMapPaths.mjs';

const chunk = path.resolve('dist/components/Button.js');
const builtMap = {
  version: 3,
  file: chunk,
  sources: [chunk, '../../src/components/Button.tsx'],
  sourcesContent: [null, 'export {};'],
  names: [],
  mappings: 'AAAA',
};

describe('withRelativePaths', () => {
  describe('GIVEN a map that names its chunk by an absolute path', () => {
    describe('WHEN it is rewritten', () => {
      it('THEN the chunk is named from the folder of the map and the rest is kept', () => {
        const map = withRelativePaths(builtMap, 'dist/components/Button.js.map');

        assert.deepEqual(map, {
          ...builtMap,
          file: 'Button.js',
          sources: ['Button.js', '../../src/components/Button.tsx'],
        });
        assert.deepEqual(findAbsolutePaths(map), []);
      });
    });
  });

  describe('GIVEN a map without absolute paths', () => {
    describe('WHEN it is rewritten', () => {
      it('THEN nothing changes', () => {
        const map = { version: 3, sources: ['../src/index.ts', null], names: [], mappings: '' };

        assert.deepEqual(
          JSON.parse(JSON.stringify(withRelativePaths(map, 'dist/index.mjs.map'))),
          map,
        );
      });
    });
  });
});

describe('findAbsolutePaths', () => {
  describe('GIVEN absolute paths of different systems', () => {
    describe('WHEN the map is checked', () => {
      it('THEN each of them is found, wherever the check runs', () => {
        const map = {
          file: '/home/someone/library/dist/index.js',
          sourceRoot: 'file:///home/someone/library',
          sources: ['C:\\library\\src\\index.ts', '../src/index.ts', null],
        };

        assert.deepEqual(findAbsolutePaths(map), [
          '/home/someone/library/dist/index.js',
          'file:///home/someone/library',
          'C:\\library\\src\\index.ts',
        ]);
      });
    });
  });
});

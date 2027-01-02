import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { transformFileSync } from '@babel/core';

const require = createRequire(import.meta.url);
const PACKAGE_ROOT = fileURLToPath(new URL('../..', import.meta.url));
const SOURCE_ROOT = path.join(PACKAGE_ROOT, 'src');
const SOURCE_FILE = /\.tsx?$/;

/** The setup of an app: Metro compiles the published `src` with the plugin of Worklets. */
const APP_SETUP = {
  babelrc: false,
  configFile: false,
  presets: [require.resolve('@react-native/babel-preset')],
  plugins: [require.resolve('react-native-worklets/plugin')],
};

function compileError(file) {
  try {
    transformFileSync(path.join(SOURCE_ROOT, file), APP_SETUP);

    return null;
  } catch (error) {
    return `${file}: ${error.message}`;
  }
}

describe('GIVEN the published sources', () => {
  describe('WHEN an app compiles them with the plugin of Worklets', () => {
    it('THEN the plugin accepts every file', () => {
      const files = readdirSync(SOURCE_ROOT, { recursive: true }).filter((file) =>
        SOURCE_FILE.test(file),
      );

      assert.ok(files.length > 0);
      assert.deepEqual(files.map(compileError).filter(Boolean), []);
    });
  });
});

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig, type TestProjectInlineConfiguration } from 'vitest/config';
import { THEME_MATRIX, type ThemeRun } from './.storybook/globals/themeMatrix.ts';

const dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Story globs are relative to `test.dir`: any other folder silently skips the
 * stories of the library.
 */
const monorepoRoot = path.resolve(dirname, '../..');

function themeProject(run: ThemeRun): TestProjectInlineConfiguration {
  return {
    plugins: [
      storybookTest({
        configDir: path.join(dirname, '.storybook'),
        storybookScript: 'npm run storybook -- --no-open',
        initialGlobals: run.globals,
      }),
    ],
    test: {
      name: run.project,
      dir: monorepoRoot,
      browser: {
        enabled: true,
        headless: true,
        provider: playwright({}),
        instances: [{ browser: 'chromium' }],
      },
      setupFiles: [path.join(dirname, '.storybook/vitest.setup.ts')],
    },
  };
}

export default defineConfig({
  test: {
    projects: THEME_MATRIX.map(themeProject),
  },
});

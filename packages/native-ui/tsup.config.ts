import { readdirSync } from 'node:fs';
import { defineConfig, type Options } from 'tsup';
import { rewriteSourceMap } from './scripts/shared/sourceMapPaths.mjs';

function entriesFrom(dir: 'components' | 'primitives'): Record<string, string> {
  const entries: Record<string, string> = {};

  for (const file of readdirSync(`src/${dir}`)) {
    if (!file.endsWith('.tsx')) {
      continue;
    }

    if (/\.(stories|test)\.tsx$/.test(file)) {
      continue;
    }

    if (file === 'index.tsx') {
      continue;
    }

    const name = file.replace(/\.tsx$/, '');

    entries[`${dir}/${name}`] = `src/${dir}/${file}`;
  }

  return entries;
}

/** Works on the written files, because tsup adds its paths after the last hook that sees a map. */
const portableSourceMaps: NonNullable<Options['plugins']>[number] = {
  name: 'portable-source-maps',
  async buildEnd({ writtenFiles }) {
    const maps = writtenFiles.filter(({ name }) => name.endsWith('.map'));

    await Promise.all(maps.map(({ name }) => rewriteSourceMap(name)));
  },
};

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'tokens/index': 'src/tokens/index.ts',
    'theme/index': 'src/theme/index.ts',
    'forms/index': 'src/modules/forms/index.ts',
    'gesture-handler/index': 'src/modules/gestureHandler/index.tsx',
    ...entriesFrom('primitives'),
    ...entriesFrom('components'),
  },
  format: ['esm', 'cjs'],
  dts: true,
  splitting: true,
  sourcemap: true,
  clean: true,
  outDir: 'dist',
  tsconfig: 'tsconfig.build.json',
  plugins: [portableSourceMaps],
  external: [
    'react',
    'react-native',
    'react-native-reanimated',
    'react-native-safe-area-context',
    'react-native-gesture-handler',
    'react-native-worklets',
    '@react-native-community/datetimepicker',
  ],
  esbuildOptions(options) {
    options.jsx = 'automatic';
    /* The archive already holds `src`, which the maps point to. */
    options.sourcesContent = false;
  },
});

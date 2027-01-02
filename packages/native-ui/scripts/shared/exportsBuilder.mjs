/**
 * Metro bundles the sources, but TypeScript has to read the built typings: the
 * sources would be checked with the compiler flags of the app.
 */
function dualEntry(source, dist) {
  return {
    'react-native': { types: `${dist}.d.mts`, default: source },
    import: { types: `${dist}.d.mts`, default: `${dist}.mjs` },
    require: { types: `${dist}.d.ts`, default: `${dist}.js` },
  };
}

/**
 * A wildcard such as `./components/*` also matches paths with slashes, so each
 * subfolder is closed with a `null` target.
 */
function closedSubfolders(area, folders) {
  return Object.fromEntries([...folders].sort().map((folder) => [`./${area}/${folder}/*`, null]));
}

export function buildExports(folders) {
  return {
    '.': dualEntry('./src/index.ts', './dist/index'),
    './primitives/*': dualEntry('./src/primitives/*.tsx', './dist/primitives/*'),
    ...closedSubfolders('primitives', folders.primitives),
    './components/*': dualEntry('./src/components/*.tsx', './dist/components/*'),
    ...closedSubfolders('components', folders.components),
    './tokens': dualEntry('./src/tokens/index.ts', './dist/tokens/index'),
    './forms': dualEntry('./src/modules/forms/index.ts', './dist/forms/index'),
    './gesture-handler': dualEntry(
      './src/modules/gestureHandler/index.tsx',
      './dist/gesture-handler/index',
    ),
    './theme': dualEntry('./src/theme/index.ts', './dist/theme/index'),
    './package.json': './package.json',
  };
}

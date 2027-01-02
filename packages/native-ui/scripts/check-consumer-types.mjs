#!/usr/bin/env node
/** Type-checks the built package the way a customer does. Run it after `npm run build`. */
import { existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import ts from 'typescript';
import { createVirtualProgram } from './shared/virtualProgram.mjs';

const PACKAGE_ROOT = process.cwd();
const FIXTURES = join(PACKAGE_ROOT, 'scripts/consumerTypes');
const BUILT_TYPINGS = join(PACKAGE_ROOT, 'dist/index.d.mts');
const LIBRARY_FIXTURE = join(FIXTURES, 'library.generated.ts');
const ENTRIES = {
  ui: '@polprog/native-ui',
  forms: '@polprog/native-ui/forms',
  gestures: '@polprog/native-ui/gesture-handler',
};

/**
 * Their refs use types that React Native keeps in private files, so TypeScript
 * cannot name them in another package. A re-export has to be annotated.
 */
const NEEDS_ANNOTATION = ['Input', 'NumberInput', 'PressableScale', 'TextArea'];

const OPTIONS = {
  target: ts.ScriptTarget.ESNext,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  customConditions: ['react-native'],
  jsx: ts.JsxEmit.ReactJSX,
  lib: ['lib.es2022.d.ts'],
  types: ['react-native'],
  strict: true,
  skipLibCheck: true,
  verbatimModuleSyntax: true,
  noUncheckedIndexedAccess: true,
  noImplicitOverride: true,
  noImplicitReturns: true,
  noPropertyAccessFromIndexSignature: true,
  noUnusedLocals: true,
  noUnusedParameters: true,
  declaration: true,
  emitDeclarationOnly: true,
  rootDir: PACKAGE_ROOT,
  outDir: join(FIXTURES, 'out'),
};

function fail(lines) {
  console.error(lines.join('\n'));
  process.exit(1);
}

function isValue(checker, item) {
  const target = item.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(item) : item;

  return (target.flags & ts.SymbolFlags.Value) !== 0;
}

function valueExports(entry) {
  const probe = join(FIXTURES, 'probe.generated.ts');
  const virtual = new Map([[probe, `import * as entry from '${entry}';\n`]]);
  const program = createVirtualProgram({ virtual, options: OPTIONS });
  const checker = program.getTypeChecker();
  const [declaration] = program.getSourceFile(probe).statements;
  const { symbol } = checker.getTypeAtLocation(declaration.importClause.namedBindings.name);

  return checker
    .getExportsOfModule(symbol)
    .filter((item) => isValue(checker, item))
    .map(({ name }) => name);
}

function reexport(namespace, name) {
  const type = NEEDS_ANNOTATION.includes(name) ? `: typeof ${namespace}.${name}` : '';

  return `export const ${namespace}_${name}${type} = ${namespace}.${name};`;
}

function libraryFixture() {
  const imports = Object.entries(ENTRIES).map(
    ([namespace, entry]) => `import * as ${namespace} from '${entry}';`,
  );
  const exported = Object.entries(ENTRIES).flatMap(([namespace, entry]) =>
    valueExports(entry).map((name) => reexport(namespace, name)),
  );

  return { count: exported.length, code: [...imports, ...exported, ''].join('\n') };
}

if (!existsSync(BUILT_TYPINGS)) {
  fail(['dist/ has no typings. Run `npm run build` first.']);
}

const library = libraryFixture();
const fixtures = readdirSync(FIXTURES).map((name) => resolve(FIXTURES, name));
const program = createVirtualProgram({
  virtual: new Map([[LIBRARY_FIXTURE, library.code]]),
  options: OPTIONS,
  files: fixtures,
});
const diagnostics = [...ts.getPreEmitDiagnostics(program), ...program.emit().diagnostics];

if (diagnostics.length > 0) {
  fail([
    ts.formatDiagnostics(diagnostics, {
      getCanonicalFileName: (path) => path,
      getCurrentDirectory: () => PACKAGE_ROOT,
      getNewLine: () => '\n',
    }),
    `${diagnostics.length} problem(s) for projects that use the package.`,
  ]);
}

const sources = program
  .getSourceFiles()
  .filter(({ fileName }) => fileName.includes('/native-ui/src/'));

if (sources.length > 0) {
  fail([`TypeScript read ${sources.length} source file(s) of the library instead of its typings.`]);
}

console.log(
  `The published typings work in an app and in a library that re-exports ${library.count} values.`,
);

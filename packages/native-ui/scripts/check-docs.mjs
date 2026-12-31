#!/usr/bin/env node
/**
 * Type-checks every TypeScript block of the public docs. A block that is not a
 * whole module says so: ```tsx fragment.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join, relative, resolve } from 'node:path';
import ts from 'typescript';
import { extractExamples, toModule } from './shared/docExamples.mjs';
import { createVirtualProgram } from './shared/virtualProgram.mjs';

const PACKAGE_ROOT = process.cwd();
const REPO_ROOT = resolve(PACKAGE_ROOT, '../..');
const STORYBOOK_DOCS = join(REPO_ROOT, 'apps/storybook/docs');
const READMES = [join(REPO_ROOT, 'README.md'), join(PACKAGE_ROOT, 'README.md')];
const FIRST_SCREEN = join(PACKAGE_ROOT, 'stories/examples/GettingStarted/App.tsx');

const NOT_INSTALLED = [
  '@expo-google-fonts/outfit',
  '@expo-google-fonts/plus-jakarta-sans',
  '@expo-google-fonts/space-grotesk',
  'react-native-haptic-feedback',
];

function documents() {
  const guides = readdirSync(STORYBOOK_DOCS, { recursive: true })
    .filter((name) => name.endsWith('.mdx'))
    .map((name) => join(STORYBOOK_DOCS, name));

  return [...READMES, ...guides];
}

function virtualFiles() {
  const files = new Map();

  documents().forEach((path) => {
    extractExamples(readFileSync(path, 'utf8'))
      .filter((example) => !example.fragment)
      .forEach((example) => {
        const name = `${basename(path)}.${example.line}.${example.extension}`;

        files.set(join(PACKAGE_ROOT, '.docs-examples', name), {
          source: `${relative(REPO_ROOT, path)}:${example.line}`,
          code: toModule(example.code),
        });
      });
  });

  const stubs = NOT_INSTALLED.map((name) => `declare module '${name}';`).join('\n');
  files.set(join(PACKAGE_ROOT, '.docs-examples', 'stubs.d.ts'), { source: 'stubs', code: stubs });

  return files;
}

function compilerOptions() {
  const { config } = ts.readConfigFile(join(PACKAGE_ROOT, 'tsconfig.json'), ts.sys.readFile);
  const { options } = ts.parseJsonConfigFileContent(config, ts.sys, PACKAGE_ROOT);

  return {
    ...options,
    /* An example may leave out what it does not show, such as an unused setter. */
    noUnusedLocals: false,
    noUnusedParameters: false,
    paths: {
      '@polprog/native-ui': ['./src/index.ts'],
      '@polprog/native-ui/tokens': ['./src/tokens/index.ts'],
      '@polprog/native-ui/theme': ['./src/theme/index.ts'],
      '@polprog/native-ui/*': ['./src/*'],
    },
  };
}

function typeErrors(files) {
  const virtual = new Map([...files].map(([path, { code }]) => [path, code]));
  const program = createVirtualProgram({ virtual, options: compilerOptions() });

  return [...files.keys()].flatMap((path) => {
    const sourceFile = program.getSourceFile(path);
    const diagnostics = [
      ...program.getSyntacticDiagnostics(sourceFile),
      ...program.getSemanticDiagnostics(sourceFile),
    ];

    return diagnostics.map((diagnostic) => {
      const { line } = sourceFile.getLineAndCharacterOfPosition(diagnostic.start ?? 0);
      const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n  ');

      return `${files.get(path).source} (line ${line + 1} of the example): ${message}`;
    });
  });
}

function missingFirstScreen() {
  if (!existsSync(FIRST_SCREEN)) {
    return [`${relative(REPO_ROOT, FIRST_SCREEN)} is missing`];
  }

  const expected = readFileSync(FIRST_SCREEN, 'utf8').trim();

  return READMES.filter(
    (path) =>
      !extractExamples(readFileSync(path, 'utf8')).some(({ code }) => code.trim() === expected),
  ).map(
    (path) =>
      `${relative(REPO_ROOT, path)}: the first screen differs from ${relative(REPO_ROOT, FIRST_SCREEN)}`,
  );
}

const files = virtualFiles();
const problems = [...missingFirstScreen(), ...typeErrors(files)];

if (problems.length > 0) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s) in the documentation examples.`);
  process.exit(1);
}

console.log(`${files.size - 1} documentation examples compile.`);

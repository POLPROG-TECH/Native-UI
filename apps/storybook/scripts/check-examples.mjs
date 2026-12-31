#!/usr/bin/env node
/**
 * Keeps every story copyable: its Copy control has to give the text of the
 * module that the story renders.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import {
  FORMS,
  LIBRARY,
  findDescriptionProblems,
  findExampleProblems,
  findStoryProblems,
} from './shared/exampleRules.mjs';
import { readInstallCommands, readStories } from './shared/storyExamples.mjs';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const LIBRARY_STORIES = join(REPO_ROOT, 'packages/native-ui/stories');
const HOST_STORIES = join(REPO_ROOT, 'apps/storybook/stories');
const GUIDES = join(REPO_ROOT, 'apps/storybook/docs');

const LIBRARY_ENTRIES = new Map([
  [LIBRARY, join(REPO_ROOT, 'packages/native-ui/src/index.ts')],
  [FORMS, join(REPO_ROOT, 'packages/native-ui/src/modules/forms/index.ts')],
]);

const RAW_IMPORT_RE = /from '([^']+\.tsx)\?raw'/g;

function filesIn(folder, suffix) {
  return readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(suffix))
    .map((entry) => join(entry.parentPath, entry.name));
}

function read(path) {
  return readFileSync(path, 'utf8');
}

function publicNamesPerEntry() {
  const program = ts.createProgram([...LIBRARY_ENTRIES.values()], {
    jsx: ts.JsxEmit.ReactJSX,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    noEmit: true,
    skipLibCheck: true,
    types: [],
  });
  const checker = program.getTypeChecker();
  const namesOf = (path) => {
    const entry = checker.getSymbolAtLocation(program.getSourceFile(path));

    return new Set(checker.getExportsOfModule(entry).map((symbol) => symbol.name));
  };

  return new Map([...LIBRARY_ENTRIES].map(([module, path]) => [module, namesOf(path)]));
}

const examplePaths = [LIBRARY_STORIES, HOST_STORIES].flatMap((root) =>
  filesIn(join(root, 'examples'), '.tsx'),
);
const exampleTexts = new Map(examplePaths.map((path) => [path, read(path)]));

/*
 * Stories without a docs page, so nothing in them is copied: `internal` tests
 * this site, `products` runs whole screens of the example app.
 */
const UNCOPIED_STORIES = ['internal', 'products'].map((folder) => join(HOST_STORIES, folder, '/'));

const stories = [LIBRARY_STORIES, HOST_STORIES]
  .flatMap((root) => filesIn(root, '.stories.tsx'))
  .filter((path) => !UNCOPIED_STORIES.some((folder) => path.startsWith(folder)))
  .map((path) => ({ path, text: read(path) }));

const guideExamples = new Set(
  filesIn(GUIDES, '.mdx').flatMap((path) =>
    [...read(path).matchAll(RAW_IMPORT_RE)].map((match) => resolve(dirname(path), match[1])),
  ),
);

function examplesFrom(storyPath) {
  return new Map(
    [...exampleTexts].map(([path, text]) => {
      const specifier = relative(dirname(storyPath), path).replace(/\.tsx$/, '');

      return [specifier, text];
    }),
  );
}

function withoutExtension(text) {
  return text.replace(/\.tsx\?raw'/g, "?raw'");
}

const publicNames = publicNamesPerEntry();

const storyProblems = stories.flatMap(({ path, text }) =>
  [
    ...findStoryProblems(withoutExtension(text), examplesFrom(path)),
    ...findDescriptionProblems(text, publicNames),
  ].map((problem) => `${relative(REPO_ROOT, path)}: ${problem}`),
);

const storiesByExample = Map.groupBy(
  stories.flatMap(({ path, text }) =>
    readStories(withoutExtension(text))
      .filter(({ copied }) => copied)
      .map(({ copied }) => ({ example: `${resolve(dirname(path), copied)}.tsx`, text })),
  ),
  ({ example }) => example,
);

function installedFor(examplePath) {
  const [first = new Set(), ...others] = (storiesByExample.get(examplePath) ?? []).map(({ text }) =>
    readInstallCommands(text),
  );

  return new Set([...first].filter((name) => others.every((names) => names.has(name))));
}

const exampleProblems = [...exampleTexts].flatMap(([path, text]) =>
  [
    ...findExampleProblems(text, {
      isGuide: guideExamples.has(path),
      installed: installedFor(path),
      publicNames,
    }),
    ...(storiesByExample.has(path) || guideExamples.has(path)
      ? []
      : ['no story or guide page shows it']),
  ].map((problem) => `${relative(REPO_ROOT, path)}: ${problem}`),
);

const problems = [...storyProblems, ...exampleProblems];

if (problems.length > 0) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s) in the story examples.`);
  process.exit(1);
}

console.log(`${examplePaths.length} example modules are copyable.`);

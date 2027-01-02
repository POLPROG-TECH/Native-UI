#!/usr/bin/env node
/** Writes a first version of every missing story. `--check` only lists them and fails. */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import ts from 'typescript';
import { readComponentProps } from './shared/componentProps.mjs';
import { exampleStub, storyStub } from './shared/storyStub.mjs';

const ROOT = join(import.meta.dirname, '..');
const FOLDERS = [
  { group: 'Components', folder: 'components' },
  { group: 'Primitives', folder: 'primitives' },
];

function withoutStory({ group, folder }) {
  return readdirSync(join(ROOT, 'src', folder))
    .filter((file) => file.endsWith('.tsx'))
    .map((file) => file.replace('.tsx', ''))
    .map((name) => ({
      name,
      group,
      source: join(ROOT, 'src', folder, `${name}.tsx`),
      sourcePath: `../../src/${folder}/${name}`,
      story: join(ROOT, 'stories', folder, `${name}.stories.tsx`),
      example: join(ROOT, 'stories/examples', name, 'Playground.tsx'),
    }))
    .filter(({ story }) => !existsSync(story));
}

function compile(paths) {
  const { config } = ts.readConfigFile(join(ROOT, 'tsconfig.build.json'), ts.sys.readFile);
  const { options } = ts.parseJsonConfigFileContent(config, ts.sys, ROOT);

  return ts.createProgram(paths, options);
}

function write(path, text) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
}

function writeStub(program, component) {
  const { name, source, story, example } = component;
  const props = readComponentProps(program, source, name);

  if (!props) {
    console.log(`Skipped ${name}: its file does not export ${name} and ${name}Props.`);

    return false;
  }

  write(story, storyStub({ ...component, props }));
  write(example, exampleStub(component));
  console.log(`Wrote ${relative(ROOT, story)}`);

  return true;
}

const missing = FOLDERS.flatMap(withoutStory);

if (missing.length === 0) {
  console.log('All components have stories.');
  process.exit(0);
}

if (process.argv.includes('--check')) {
  console.error(`${missing.length} component(s) without a story:`);
  missing.forEach(({ story }) => console.error(`  ${relative(ROOT, story)}`));
  console.error('Run `npm run stories:generate` for a first version.');
  process.exit(1);
}

const program = compile(missing.map(({ source }) => source));
const written = missing.filter((component) => writeStub(program, component)).length;

console.log(
  `${written} stub(s) written. Add a description and real variants to each, and put it into a group in apps/storybook/shared/componentCatalog.ts.`,
);

import type { ComponentType } from 'react';

/** The files that Storybook shows and copies, so the phone never shows other code than the docs. */
const files = require.context('../../../../packages/native-ui/stories/examples', true, /\.tsx$/);

const EXAMPLE_FILE = /^\.\/(\w+)\/(\w+)\.tsx$/;

/** The simplest example of a component has one of these names. */
const FIRST_FILES: ReadonlyArray<string> = ['Playground', 'Default'];

export interface Example {
  /** Path of the file. */
  id: string;
  title: string;
}

export interface ExampleGroup {
  /** Name of the component, or of the topic for examples that join several. */
  name: string;
  examples: ReadonlyArray<Example>;
}

const inWords = (fileName: string) => fileName.replace(/([a-z])([A-Z])/g, '$1 $2');

const rankOf = ({ title }: Example) => (FIRST_FILES.includes(title) ? 0 : 1);

function groupFiles(ids: ReadonlyArray<string>): ExampleGroup[] {
  const groups = new Map<string, Example[]>();

  for (const id of ids) {
    const [, name, fileName] = EXAMPLE_FILE.exec(id) ?? [];

    if (name !== undefined && fileName !== undefined) {
      groups.set(name, [...(groups.get(name) ?? []), { id, title: inWords(fileName) }]);
    }
  }

  return [...groups]
    .map(([name, examples]) => ({
      name,
      examples: examples.sort((a, b) => rankOf(a) - rankOf(b) || a.title.localeCompare(b.title)),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export const EXAMPLE_GROUPS: ReadonlyArray<ExampleGroup> = groupFiles(files.keys());

export function findExampleGroup(name: string): ExampleGroup | undefined {
  return EXAMPLE_GROUPS.find((group) => group.name === name);
}

const isComponent = (value: unknown): value is ComponentType => typeof value === 'function';

/** Runs the file, so call it only for an example that is going to be shown. */
export function componentOfExample({ id }: Example): ComponentType | undefined {
  const file = files<Record<string, unknown>>(id);

  return Object.values(file).find(isComponent);
}

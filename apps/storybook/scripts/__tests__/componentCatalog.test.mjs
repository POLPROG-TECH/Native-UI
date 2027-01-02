import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { importTypeScript } from '../shared/importTypeScript.mjs';

const appRoot = path.resolve(import.meta.dirname, '../..');
const storiesRoot = path.resolve(appRoot, '../../packages/native-ui/stories');
const { CATALOG, CATALOG_GROUPS, CATALOG_NAMES, SIDEBAR_FOLDER, storyIdOf } =
  await importTypeScript(path.join(appRoot, 'shared/componentCatalog.ts'));

/** `Icon slot` explains a convention and is not a component. */
const NOT_A_COMPONENT = new Set(['Icon slot']);
const COMPONENTS = 'Components/';

function storyMeta(file) {
  const source = readFileSync(file, 'utf8');

  return {
    title: /^ {2}title: '([^']+)'/m.exec(source)?.[1] ?? '',
    hasOwnPage: !source.includes("'!autodocs'"),
    id: /^ {2}id: '([^']+)'/m.exec(source)?.[1],
  };
}

const written = ['components', 'primitives'].flatMap((folder) =>
  readdirSync(path.join(storiesRoot, folder))
    .filter((file) => file.endsWith('.stories.tsx'))
    .map((file) => storyMeta(path.join(storiesRoot, folder, file))),
);

const guides = readdirSync(path.join(appRoot, 'docs'))
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => readFileSync(path.join(appRoot, 'docs', file), 'utf8'));

const catalogued = CATALOG_GROUPS.flatMap((group) =>
  CATALOG[group].map((name) => ({
    title: `${SIDEBAR_FOLDER[group]}/${name}`,
    id: storyIdOf(group, name),
  })),
);

describe('componentCatalog', () => {
  describe('GIVEN the stories of the library', () => {
    describe('WHEN their titles are compared with the catalog', () => {
      const titles = written
        .map(({ title }) => title)
        .filter((title) => !NOT_A_COMPONENT.has(title.split('/').at(-1)));

      it('THEN every component stands in the group of the catalog', () => {
        assert.deepEqual(titles.sort(), catalogued.map(({ title }) => title).sort());
      });

      it('THEN every component has a page, written by hand or made from its stories', () => {
        const withoutPage = written
          .filter(({ hasOwnPage }) => !hasOwnPage)
          .map(({ title }) => title.split('/').at(-1))
          .filter(
            (name) => !guides.some((guide) => guide.includes(`<Meta of={${name}Stories} />`)),
          );

        assert.deepEqual(withoutPage, []);
      });

      it('THEN no component is listed twice', () => {
        assert.equal(new Set(CATALOG_NAMES).size, CATALOG_NAMES.length);
      });
    });

    describe('WHEN a component stands in a folder', () => {
      const ids = new Map(catalogued.map(({ title, id }) => [title, id]));

      it('THEN its address leaves the folder out, so old links keep working', () => {
        for (const { title, id } of written.filter((meta) => meta.title.startsWith(COMPONENTS))) {
          assert.equal(id, ids.get(title), title);
        }
      });
    });
  });

  describe('GIVEN the order of the sidebar', () => {
    describe('WHEN Storybook sorts the components', () => {
      it('THEN the groups follow the order of the catalog', () => {
        const preview = readFileSync(path.join(appRoot, '.storybook/preview.tsx'), 'utf8');
        const order = /'Components',\s*\[([^\]]+)\]/.exec(preview)?.[1] ?? '';
        const folders = Object.values(SIDEBAR_FOLDER)
          .filter((folder) => folder.startsWith(COMPONENTS))
          .map((folder) => folder.slice(COMPONENTS.length));

        assert.deepEqual(
          [...order.matchAll(/'([^']+)'/g)].map((match) => match[1]),
          folders,
        );
      });
    });
  });
});

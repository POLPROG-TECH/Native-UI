import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { codeNamesIn, outlineOf, readDescription } from '../shared/componentDescriptions.mjs';
import { importTypeScript } from '../shared/importTypeScript.mjs';

const APP = path.resolve(import.meta.dirname, '../..');
const STORIES = path.resolve(APP, '../../packages/native-ui/stories');
const TRANSLATIONS = path.join(APP, 'docs/components-pl');
const STORY_FOLDERS = ['components', 'primitives'];

/** Its page is written by hand in both languages. */
const OWN_PAGE = 'Toast';

const { CATALOG_NAMES } = await importTypeScript(
  new URL('../../shared/componentCatalog.ts', import.meta.url),
);

const storyOf = (name) =>
  STORY_FOLDERS.map((folder) => path.join(STORIES, folder, `${name}.stories.tsx`)).find(existsSync);

const translationOf = (name) => readFileSync(path.join(TRANSLATIONS, `${name}.md`), 'utf8');

const described = CATALOG_NAMES.filter((name) => name !== OWN_PAGE);

describe('GIVEN the descriptions of the components', () => {
  describe('WHEN the catalog is compared with the Polish files', () => {
    it('THEN every component has one and no file is left over', () => {
      const files = readdirSync(TRANSLATIONS).map((file) => path.basename(file, '.md'));

      assert.deepEqual(files.sort(), [...described].sort());
    });
  });

  described.forEach((name) => {
    describe(`WHEN ${name} is read in both languages`, () => {
      const english = readDescription(storyOf(name));
      const polish = translationOf(name);

      it('THEN both have the same headings, lists and tables', () => {
        assert.deepEqual(outlineOf(polish), outlineOf(english));
      });

      it('THEN both name the same props and tokens', () => {
        assert.deepEqual(codeNamesIn(polish), codeNamesIn(english));
      });
    });
  });
});

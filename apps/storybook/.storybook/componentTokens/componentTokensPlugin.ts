import { readFileSync } from 'node:fs';
import * as path from 'node:path';
import type { Plugin } from 'vite';
import { componentFiles, filesIn, SOURCE_FILE } from '../libraryFiles.ts';
import { readTokenGroups } from './readTokenGroups.ts';
import { readTokenNotes, type TokenNotes } from './readTokenNotes.ts';

export const COMPONENT_TOKENS_MODULE = 'virtual:nui-component-tokens';
const RESOLVED_ID = `\0${COMPONENT_TOKENS_MODULE}`;

const TOKEN_TYPES_FOLDER = path.join('src', 'tokens', 'components');

const read = (file: string) => readFileSync(file, 'utf8');

/** Paths start at the library, so the folders of the machine stay out of the page. */
function groupsByFile(libraryRoot: string, notes: TokenNotes): Record<string, string[]> {
  const known = new Set(Object.keys(notes));

  return Object.fromEntries(
    componentFiles(libraryRoot)
      .map(
        (file) =>
          [`/${path.relative(libraryRoot, file)}`, readTokenGroups(read(file), known)] as const,
      )
      .filter(([, groups]) => groups.length > 0),
  );
}

/** Tells the docs which tokens a component has, straight from the source of the library. */
export function componentTokensPlugin(libraryRoot: string): Plugin {
  return {
    name: 'nui-component-tokens',
    resolveId(id) {
      return id === COMPONENT_TOKENS_MODULE ? RESOLVED_ID : undefined;
    },
    load(id) {
      if (id !== RESOLVED_ID) {
        return undefined;
      }

      const types = filesIn(path.join(libraryRoot, TOKEN_TYPES_FOLDER), SOURCE_FILE);

      [...types, ...componentFiles(libraryRoot)].forEach((file) => this.addWatchFile(file));

      const notes = readTokenNotes(types.map(read));
      const tokens = { notes, groups: groupsByFile(libraryRoot, notes) };

      return `export const COMPONENT_TOKENS = ${JSON.stringify(tokens)};`;
    },
  };
}

import { existsSync, readFileSync } from 'node:fs';
import * as path from 'node:path';
import type { Plugin, ViteDevServer } from 'vite';
import { COMPONENT_FOLDERS, componentFiles, filesIn, SOURCE_FILE } from './libraryFiles.ts';
import {
  extractRawRefs,
  type RawTokenRef,
} from '../docs/components/search/tokens/tokenReferences.ts';

export const TOKEN_REFS_MODULE = 'virtual:nui-token-refs';
const RESOLVED_ID = `\0${TOKEN_REFS_MODULE}`;

const STORY_FILE = /\.stories\.tsx$/;

function refsByFile(files: ReadonlyArray<string>): Record<string, ReadonlyArray<RawTokenRef>> {
  return Object.fromEntries(
    files.map((file) => [file, extractRawRefs(readFileSync(file, 'utf8'))] as const),
  );
}

const EXAMPLES_FOLDER = path.join('stories', 'examples');

function scannedRoots(libraryRoot: string): string[] {
  const folders = ['src', 'stories'].flatMap((base) =>
    COMPONENT_FOLDERS.map((folder) => path.join(base, folder)),
  );

  return [...folders, EXAMPLES_FOLDER].map((folder) => path.join(libraryRoot, folder) + path.sep);
}

/** `iconSlot.stories.tsx` renders the modules in `stories/examples/IconSlot`. */
function examplesOf(libraryRoot: string, storyFile: string): string[] {
  const name = path.basename(storyFile).replace(STORY_FILE, '');
  const folder = path.join(
    libraryRoot,
    EXAMPLES_FOLDER,
    name.charAt(0).toUpperCase() + name.slice(1),
  );

  return existsSync(folder) ? filesIn(folder, SOURCE_FILE) : [];
}

function refsByStory(
  libraryRoot: string,
  stories: ReadonlyArray<string>,
): Record<string, ReadonlyArray<RawTokenRef>> {
  return Object.fromEntries(
    stories.map((story) => {
      const sources = [story, ...examplesOf(libraryRoot, story)].map((file) =>
        readFileSync(file, 'utf8'),
      );

      return [story, extractRawRefs(sources.join('\n'))] as const;
    }),
  );
}

/*
 * `addWatchFile` only covers files that existed at the last load, so a new or
 * deleted component has to rebuild the list as well.
 */
function reloadOnAddOrRemove(server: ViteDevServer, libraryRoot: string): void {
  const roots = scannedRoots(libraryRoot);
  const reload = (file: string) => {
    const module = server.moduleGraph.getModuleById(RESOLVED_ID);

    if (module && roots.some((root) => file.startsWith(root))) {
      void server.reloadModule(module);
    }
  };

  /* The library lives outside the Storybook root, so its folders are watched explicitly. */
  server.watcher.add(roots);
  server.watcher.on('add', reload);
  server.watcher.on('unlink', reload);
}

export function tokenRefsPlugin(libraryRoot: string): Plugin {
  return {
    name: 'nui-token-refs',
    configureServer(server) {
      reloadOnAddOrRemove(server, libraryRoot);
    },
    resolveId(id) {
      return id === TOKEN_REFS_MODULE ? RESOLVED_ID : undefined;
    },
    load(id) {
      if (id !== RESOLVED_ID) {
        return undefined;
      }

      const components = componentFiles(libraryRoot);
      const stories = COMPONENT_FOLDERS.flatMap((folder) =>
        filesIn(path.join(libraryRoot, 'stories', folder), STORY_FILE),
      );
      const examples = stories.flatMap((story) => examplesOf(libraryRoot, story));

      [...components, ...stories, ...examples].forEach((file) => this.addWatchFile(file));

      const sources = {
        components: refsByFile(components),
        stories: refsByStory(libraryRoot, stories),
      };

      return `export const USAGE_SOURCES = ${JSON.stringify(sources)};`;
    },
  };
}

import { readdirSync } from 'node:fs';
import * as path from 'node:path';

export const SOURCE_FILE = /\.tsx?$/;

export const COMPONENT_FOLDERS = ['components', 'primitives'];

export function filesIn(directory: string, pattern: RegExp): string[] {
  return readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && pattern.test(entry.name))
    .map((entry) => path.join(entry.parentPath, entry.name));
}

/** The source files of every component and primitive of the library. */
export function componentFiles(libraryRoot: string): string[] {
  return COMPONENT_FOLDERS.flatMap((folder) =>
    filesIn(path.join(libraryRoot, 'src', folder), SOURCE_FILE),
  );
}

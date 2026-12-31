/**
 * tsup writes the absolute path of each chunk into its CommonJS maps, which
 * would publish the home directory of whoever built the package.
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const FILE_URL = 'file:';

function isAbsolute(name) {
  return path.win32.isAbsolute(name) || name.startsWith(FILE_URL);
}

export function findAbsolutePaths({ file, sourceRoot, sources }) {
  return [file, sourceRoot, ...sources].filter(
    (name) => typeof name === 'string' && isAbsolute(name),
  );
}

export function withRelativePaths(map, mapPath) {
  const folder = path.dirname(path.resolve(mapPath));
  const fromMap = (name) =>
    typeof name === 'string' && path.isAbsolute(name)
      ? path.relative(folder, name).replaceAll(path.sep, path.posix.sep)
      : name;

  return { ...map, file: fromMap(map.file), sources: map.sources.map(fromMap) };
}

export async function rewriteSourceMap(mapPath) {
  const map = JSON.parse(await readFile(mapPath, 'utf8'));

  await writeFile(mapPath, JSON.stringify(withRelativePaths(map, mapPath)));
}

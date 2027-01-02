const DIRECT_READ = /\bcomponents\.([A-Za-z0-9]+)/g;
const DESTRUCTURED_READ = /\{([^{}]+)\}\s*=\s*(?:\w+(?:\(\))?\.)?components\s*;/g;
const RENAMED = ':';

/** The groups of `theme.components` that a source file reads. */
export function readTokenGroups(source: string, known: ReadonlySet<string>): string[] {
  const direct = [...source.matchAll(DIRECT_READ)].map((match) => match[1] ?? '');
  const destructured = [...source.matchAll(DESTRUCTURED_READ)]
    .flatMap((match) => (match[1] ?? '').split(','))
    .map((name) => (name.split(RENAMED)[0] ?? '').trim());

  return [...new Set([...direct, ...destructured])].filter((name) => known.has(name));
}

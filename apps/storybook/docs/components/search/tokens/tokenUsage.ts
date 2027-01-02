import { tokenPath } from './tokenCatalog';
import { extractRawRefs, type RawTokenRef } from './tokenReferences';
import {
  TOKEN_KIND,
  type ComponentDoc,
  type TokenEntry,
  type TokenKind,
  type TokenUsage,
  type UsageIndex,
} from '../searchTypes';

export type KnownTokenKeys = Record<TokenKind, ReadonlySet<string>>;

export type RefFiles = Readonly<Record<string, ReadonlyArray<RawTokenRef>>>;

export interface UsageSources {
  components: RefFiles;
  stories: RefFiles;
}

const LIBRARY_ROOT_MARKER = 'packages/native-ui/';

/** A folder ends with a slash, a file does not. */
const OWNER_PATTERN = /\/src\/(?:components|primitives)\/([^/]+?)(\.tsx?)?(\/|$)/;
const PATH_SEPARATOR = '/';

interface SourceOwner {
  name: string;
  isFolder: boolean;
}

export function normalizeName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function knownKeysOf(tokens: ReadonlyArray<TokenEntry>): KnownTokenKeys {
  const keysOf = (kind: TokenKind) =>
    new Set(tokens.filter((token) => token.kind === kind).map((token) => token.key));

  return {
    color: keysOf(TOKEN_KIND.color),
    spacing: keysOf(TOKEN_KIND.spacing),
    radius: keysOf(TOKEN_KIND.radius),
    typography: keysOf(TOKEN_KIND.typography),
  };
}

export function knownRefs(raw: ReadonlyArray<RawTokenRef>, known: KnownTokenKeys): Set<string> {
  return new Set(
    raw.filter(([kind, key]) => known[kind].has(key)).map(([kind, key]) => tokenPath(kind, key)),
  );
}

export function extractTokenRefs(source: string, known: KnownTokenKeys): Set<string> {
  return knownRefs(extractRawRefs(source), known);
}

export function libraryRelativePath(path: string): string | null {
  const start = path.indexOf(LIBRARY_ROOT_MARKER);

  return start === -1 ? null : path.slice(start + LIBRARY_ROOT_MARKER.length);
}

export function sourceOwnerOf(path: string): SourceOwner | null {
  const match = OWNER_PATTERN.exec(path);
  const segment = match?.[1];

  if (match === null || segment === undefined) {
    return null;
  }

  return { name: normalizeName(segment), isFolder: match[3] === PATH_SEPARATOR };
}

/**
 * A component owns its own file and the helper folder named after it or its
 * family, such as `field/` for `FieldLabel`. Files only match exactly, so
 * `Text.tsx` is not credited to `TextArea`.
 */
export function ownsSource(componentName: string, owner: SourceOwner): boolean {
  const key = normalizeName(componentName);

  return key === owner.name || (owner.isFolder && key.startsWith(owner.name));
}

interface ScannedSource {
  owner: SourceOwner;
  refs: ReadonlySet<string>;
}

interface LibraryScan {
  sources: ReadonlyArray<ScannedSource>;
  stories: ReadonlyMap<string, ReadonlyArray<RawTokenRef>>;
  known: KnownTokenKeys;
}

function scanComponentSources(files: RefFiles, known: KnownTokenKeys): ScannedSource[] {
  return Object.entries(files).flatMap(([path, refs]) => {
    const owner = sourceOwnerOf(path);

    return owner === null ? [] : [{ owner, refs: knownRefs(refs, known) }];
  });
}

function storiesByLibraryPath(files: RefFiles): Map<string, ReadonlyArray<RawTokenRef>> {
  return new Map(
    Object.entries(files).flatMap(([path, source]) => {
      const relative = libraryRelativePath(path);

      if (relative === null) {
        return [];
      }

      const entry: [string, ReadonlyArray<RawTokenRef>] = [relative, source];

      return [entry];
    }),
  );
}

function usesOf(name: string, sources: ReadonlyArray<ScannedSource>): Set<string> {
  const owned = sources.filter(({ owner }) => ownsSource(name, owner));

  return new Set(owned.flatMap(({ refs }) => [...refs]));
}

/** Paths of the tokens that the source of one component reads, such as `colors.primary`. */
export function tokensReadBy(name: string, files: RefFiles, known: KnownTokenKeys): Set<string> {
  return usesOf(name, scanComponentSources(files, known));
}

function usageOf(doc: ComponentDoc, { sources, stories, known }: LibraryScan): TokenUsage {
  const uses = usesOf(doc.name, sources);
  const storyPath = libraryRelativePath(doc.importPath);
  const story = storyPath === null ? undefined : stories.get(storyPath);
  const documents = story === undefined ? new Set<string>() : knownRefs(story, known);

  return { uses, documents };
}

export function buildUsageIndex(
  docs: ReadonlyArray<ComponentDoc>,
  sources: UsageSources,
  known: KnownTokenKeys,
): UsageIndex {
  const scan: LibraryScan = {
    sources: scanComponentSources(sources.components, known),
    stories: storiesByLibraryPath(sources.stories),
    known,
  };

  return new Map(docs.map((doc) => [doc.id, usageOf(doc, scan)]));
}

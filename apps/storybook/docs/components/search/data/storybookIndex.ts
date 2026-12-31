import { isRecord } from '../../../../shared/isRecord';
import { VIEW_MODE } from '../../../../shared/viewMode';
import { COMPONENT_SECTIONS, STORYBOOK_URLS } from '../searchConfig';
import type { ComponentDoc, StorybookDocsIndex } from '../searchTypes';

interface IndexEntry {
  id: string;
  title: string;
  type: string;
  importPath: string;
}

function isIndexEntry(value: unknown): value is IndexEntry {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    typeof value.type === 'string' &&
    typeof value.importPath === 'string'
  );
}

function toComponentDoc(entry: IndexEntry): ComponentDoc | null {
  const segments = entry.title.split('/');
  const section = segments[0] ?? '';
  const name = segments[segments.length - 1] ?? '';

  if (segments.length < 2 || !COMPONENT_SECTIONS.includes(section)) {
    return null;
  }

  return { id: entry.id, name, section, importPath: entry.importPath };
}

function uniqueComponents(entries: ReadonlyArray<IndexEntry>): ComponentDoc[] {
  const byTitle = new Map<string, ComponentDoc>();

  entries.forEach((entry) => {
    const doc = toComponentDoc(entry);

    if (doc !== null && !byTitle.has(entry.title)) {
      byTitle.set(entry.title, doc);
    }
  });

  return [...byTitle.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function parseStorybookIndex(payload: unknown): StorybookDocsIndex | null {
  if (!isRecord(payload) || !isRecord(payload.entries)) {
    return null;
  }

  const docsEntries = Object.values(payload.entries)
    .filter(isIndexEntry)
    .filter((entry) => entry.type === VIEW_MODE.docs);
  const docsIdByTitle = new Map<string, string>();

  docsEntries.forEach((entry) => {
    if (!docsIdByTitle.has(entry.title)) {
      docsIdByTitle.set(entry.title, entry.id);
    }
  });

  return { components: uniqueComponents(docsEntries), docsIdByTitle };
}

export async function loadStorybookIndex(signal: AbortSignal): Promise<StorybookDocsIndex> {
  const response = await fetch(new URL(STORYBOOK_URLS.index, window.location.href), { signal });

  if (!response.ok) {
    throw new Error(`Storybook index request failed with status ${response.status}`);
  }

  const payload: unknown = await response.json();
  const index = parseStorybookIndex(payload);

  if (index === null) {
    throw new Error('Storybook index has an unexpected shape');
  }

  return index;
}

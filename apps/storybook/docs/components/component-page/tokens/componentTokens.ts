import { COMPONENT_TOKENS as GENERATED } from 'virtual:nui-component-tokens';
import type { ComponentTokens } from '@polprog/native-ui';
import type { TokenNote } from '../../../../.storybook/componentTokens/readTokenNotes';
import type { CatalogName } from '../../../../shared/componentCatalog';
import { isRecord } from '../../../../shared/isRecord';
import { normalizeName, ownsSource, sourceOwnerOf } from '../../search/tokens/tokenUsage';

export interface TokenGroup {
  /** Key of `theme.components`. */
  key: string;
  notes: ReadonlyArray<TokenNote>;
}

interface ComponentTokensData {
  notes: Readonly<Record<string, ReadonlyArray<TokenNote>>>;
  /** Groups that a source file reads, by its path in the library. */
  groups: Readonly<Record<string, ReadonlyArray<string>>>;
}

/** These are put together from other components and take their tokens. */
const TAKEN_FROM: Partial<Record<CatalogName, ReadonlyArray<keyof ComponentTokens>>> = {
  NumberInput: ['input'],
  InputPrompt: ['modal', 'input'],
};

const isNote = (value: unknown): value is TokenNote =>
  isRecord(value) && typeof value.token === 'string' && typeof value.note === 'string';

const isText = (value: unknown): value is string => typeof value === 'string';

function isListRecord<Item>(
  value: unknown,
  isItem: (item: unknown) => item is Item,
): value is Readonly<Record<string, ReadonlyArray<Item>>> {
  return (
    isRecord(value) &&
    Object.values(value).every((items) => Array.isArray(items) && items.every(isItem))
  );
}

function isComponentTokensData(value: unknown): value is ComponentTokensData {
  return isRecord(value) && isListRecord(value.notes, isNote) && isListRecord(value.groups, isText);
}

/** The virtual module is untyped, so its shape is checked here. */
function loadComponentTokens(): ComponentTokensData {
  if (!isComponentTokensData(GENERATED)) {
    throw new Error('virtual:nui-component-tokens has an unexpected shape');
  }

  return GENERATED;
}

const DATA = loadComponentTokens();

function groupsReadBy(name: CatalogName): string[] {
  return Object.entries(DATA.groups).flatMap(([path, groups]) => {
    const owner = sourceOwnerOf(path);

    return owner !== null && ownsSource(name, owner) ? groups : [];
  });
}

/** The tokens of a component, its own group first. */
export function tokenGroupsOf(name: CatalogName): TokenGroup[] {
  const isOwn = (key: string) => normalizeName(key) === normalizeName(name);
  const keys = [...new Set([...(TAKEN_FROM[name] ?? []), ...groupsReadBy(name)])];

  return keys
    .sort((a, b) => Number(isOwn(b)) - Number(isOwn(a)))
    .map((key) => ({ key, notes: DATA.notes[key] ?? [] }));
}

/** Every group of `theme.components` that the docs know. */
export const TOKEN_GROUP_KEYS: ReadonlyArray<string> = Object.keys(DATA.notes);

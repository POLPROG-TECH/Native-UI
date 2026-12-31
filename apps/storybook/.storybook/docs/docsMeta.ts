import libraryPackage from '../../../../packages/native-ui/package.json';
import usageSnapshot from '../../docs/data/production-usage.json';
import { DOCS_GROUP } from '../../shared/docsGroup';
import type { DocsLanguage } from '../../shared/docsGlobals';
import { STATUS_TAG, type StatusTag } from '../statusTags';

export interface Guidelines {
  do: ReadonlyArray<string>;
  dont: ReadonlyArray<string>;
}

export interface PublicApi {
  imports: ReadonlyArray<string>;
  /** File below `src/<group>/` without its extension, when it differs from the title. */
  sourceFile?: string;
}

export interface ProductionApp {
  name: string;
  url: string;
}

const DEFAULT_SOURCE_REF = 'main';

function sourceRef(): string {
  const fromEnv: unknown = import.meta.env.STORYBOOK_SOURCE_REF;

  return typeof fromEnv === 'string' && fromEnv.length > 0 ? fromEnv : DEFAULT_SOURCE_REF;
}

function repositoryWebUrl(url: string): string {
  return url.replace(/^git\+/, '').replace(/\.git$/, '');
}

export const SOURCE_REPOSITORY = `${repositoryWebUrl(libraryPackage.repository.url)}/blob/${sourceRef()}/${libraryPackage.repository.directory}/src`;

export interface DocsPageCopy {
  copy: string;
  copied: string;
  copyFailed: string;
  recoveryTitle: string;
  recoveryHint: string;
  recoveryField: string;
  recoveryClose: string;
  viewSource: string;
  examplesNote: readonly [before: string, after: string];
  setupLink: string;
  usedBy: string;
  axeChecked: string;
  guidelinesLabel: string;
  doTitle: string;
  dontTitle: string;
  statusTags: Record<StatusTag, string>;
}

export const DOCS_PAGE_COPY: Record<DocsLanguage, DocsPageCopy> = {
  en: {
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Copy failed',
    recoveryTitle: 'The browser blocked the clipboard',
    recoveryHint: 'The code below is selected. Press Ctrl+C, or Cmd+C on a Mac, to copy it.',
    recoveryField: 'Code to copy',
    recoveryClose: 'Close',
    viewSource: 'View source',
    examplesNote: [
      'Every example is a complete file. Render it inside NativeUIProvider, as shown in ',
      '.',
    ],
    setupLink: 'Getting Started',
    usedBy: 'Part of the UI kit of',
    axeChecked: 'axe checked',
    guidelinesLabel: 'Usage guidelines',
    doTitle: 'Do',
    dontTitle: "Don't",
    statusTags: {
      new: 'New',
      beta: 'Beta',
      stable: 'Stable',
      deprecated: 'Deprecated',
      'native-only': 'Native only',
    },
  },
  pl: {
    copy: 'Kopiuj',
    copied: 'Skopiowano',
    copyFailed: 'Nie udało się skopiować',
    recoveryTitle: 'Przeglądarka zablokowała schowek',
    recoveryHint:
      'Kod poniżej jest zaznaczony. Naciśnij Ctrl+C, a na Macu Cmd+C, aby go skopiować.',
    recoveryField: 'Kod do skopiowania',
    recoveryClose: 'Zamknij',
    viewSource: 'Zobacz kod źródłowy',
    examplesNote: [
      'Każdy przykład to kompletny plik. Renderuj go wewnątrz NativeUIProvider, tak jak pokazuje strona ',
      '.',
    ],
    setupLink: 'Getting Started',
    usedBy: 'Część zestawu UI aplikacji',
    axeChecked: 'sprawdzone przez axe',
    guidelinesLabel: 'Wytyczne użycia',
    doTitle: 'Zalecane',
    dontTitle: 'Niezalecane',
    statusTags: {
      new: 'Nowy',
      beta: 'Beta',
      stable: 'Stabilny',
      deprecated: 'Przestarzały',
      'native-only': 'Tylko natywnie',
    },
  },
};

const SOURCE_FOLDERS: ReadonlyMap<string, string> = new Map([
  [DOCS_GROUP.components, 'components'],
  [DOCS_GROUP.primitives, 'primitives'],
]);

function isStringArray(value: unknown): value is ReadonlyArray<string> {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

export function readGuidelines(value: unknown): Guidelines | null {
  if (typeof value !== 'object' || value === null || !('do' in value) || !('dont' in value)) {
    return null;
  }

  return isStringArray(value.do) && isStringArray(value.dont)
    ? { do: value.do, dont: value.dont }
    : null;
}

export function readPublicApi(value: unknown, name: string): PublicApi {
  const fallback = { imports: [name] };

  if (typeof value !== 'object' || value === null || !('imports' in value)) {
    return fallback;
  }

  if (!isStringArray(value.imports)) {
    return fallback;
  }

  const sourceFile =
    'sourceFile' in value && typeof value.sourceFile === 'string' ? value.sourceFile : undefined;

  return { imports: value.imports, sourceFile };
}

export function isStatusTag(tag: string): tag is StatusTag {
  return Object.values(STATUS_TAG).some((status) => status === tag);
}

export function splitTitle(title: string): { group: string; name: string } {
  const parts = title.split('/');

  return { group: parts.slice(0, -1).join(' / '), name: parts[parts.length - 1] ?? title };
}

export function sourceHref(group: string, name: string): string | null {
  const folder = SOURCE_FOLDERS.get(group);

  return folder === undefined ? null : `${SOURCE_REPOSITORY}/${folder}/${name}.tsx`;
}

export function appsUsing(name: string): ProductionApp[] {
  const usedBy: unknown = Object.entries(usageSnapshot.usage).find(([key]) => key === name)?.[1];

  if (!isStringArray(usedBy)) {
    return [];
  }

  return usageSnapshot.apps.filter((app) => usedBy.includes(app.name));
}

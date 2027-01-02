import { useSyncExternalStore } from 'react';
import type { Globals } from 'storybook/internal/types';
import { DOCS_LANGUAGE, type DocsLanguage } from './languages';

export type { DocsLanguage };

export const DOCS_LANGUAGES: ReadonlyArray<DocsLanguage> = Object.values(DOCS_LANGUAGE);

export const FALLBACK_DOCS_LANGUAGE: DocsLanguage = DOCS_LANGUAGE.en;

let snapshot: Globals = {};
const listeners = new Set<() => void>();

/** MDX pages render outside of any decorator, so the preview feeds this store from the channel. */
export function setDocsGlobals(globals: Globals): void {
  snapshot = globals;
  listeners.forEach((listener) => listener());
}

export function getDocsGlobals(): Globals {
  return snapshot;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  return () => listeners.delete(listener);
}

export function languageOf(globals: Globals): DocsLanguage {
  const locale: unknown = globals.locale;

  return DOCS_LANGUAGES.find((language) => language === locale) ?? FALLBACK_DOCS_LANGUAGE;
}

export function useDocsGlobal<Value>(select: (globals: Globals) => Value): Value {
  return useSyncExternalStore(
    subscribe,
    () => select(snapshot),
    () => select({}),
  );
}

const NO_GLOBALS: Globals = {};

export function useDocsGlobals(): Globals {
  return useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => NO_GLOBALS,
  );
}

export function useDocsLanguage(): DocsLanguage {
  return useDocsGlobal(languageOf);
}

export function useLocalized<Copy>(copy: Record<DocsLanguage, Copy>): Copy {
  return copy[useDocsLanguage()];
}

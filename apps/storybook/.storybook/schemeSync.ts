import type { Globals } from 'storybook/internal/types';
import { SCHEME, type Scheme } from '../shared/scheme';
import { GLOBALS } from './globals/definitions';

export const SCHEME_ATTRIBUTE = 'data-nui-scheme';

const DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';

function prefersDark(): boolean {
  return typeof window !== 'undefined' && window.matchMedia(DARK_SCHEME_QUERY).matches;
}

export function schemeForMode(mode: unknown): Scheme {
  if (mode === SCHEME.light || mode === SCHEME.dark) {
    return mode;
  }

  return prefersDark() ? SCHEME.dark : SCHEME.light;
}

export function schemeForGlobals(globals: Globals | undefined): Scheme {
  return schemeForMode(globals?.theme ?? GLOBALS.theme.defaultValue);
}

export function globalsOf(payload: unknown): Globals | undefined {
  if (typeof payload !== 'object' || payload === null || !('globals' in payload)) {
    return undefined;
  }

  const { globals } = payload;

  return typeof globals === 'object' && globals !== null ? { ...globals } : undefined;
}

export function watchOsScheme(onChange: () => void): () => void {
  const query = window.matchMedia(DARK_SCHEME_QUERY);

  query.addEventListener('change', onChange);

  return () => query.removeEventListener('change', onChange);
}

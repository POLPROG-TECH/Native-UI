import type { Globals, GlobalTypes } from 'storybook/internal/types';
import { GLOBALS, type GlobalDefinition, type GlobalKey } from './definitions';

export type GlobalValue<Key extends GlobalKey> = (typeof GLOBALS)[Key]['options'][number]['value'];

function isOptionOf<Value extends string>(
  definition: GlobalDefinition<Value>,
  raw: unknown,
): raw is Value {
  return definition.options.some((option) => option.value === raw);
}

/** A stale URL can hold a removed option, which falls back to the default. */
export function readGlobal<Key extends GlobalKey>(globals: Globals, key: Key): GlobalValue<Key> {
  const definition: GlobalDefinition<GlobalValue<Key>> = GLOBALS[key];
  const raw: unknown = globals[key];

  return isOptionOf(definition, raw) ? raw : definition.defaultValue;
}

/** No `toolbar` entries: the Appearance menu of the manager renders every global. */
export function previewGlobalTypes(): GlobalTypes {
  return Object.fromEntries(
    Object.entries(GLOBALS).map(([key, definition]) => [
      key,
      { name: definition.title, description: definition.description },
    ]),
  );
}

export function previewInitialGlobals(): Globals {
  return Object.fromEntries(
    Object.entries(GLOBALS).map(([key, definition]) => [key, definition.defaultValue]),
  );
}

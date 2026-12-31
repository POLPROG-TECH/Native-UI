import { isWeb } from './platform';

export interface WebKeyEvent {
  key?: string;
}

type Listener = (event: WebKeyEvent) => void;

/** The package has no DOM types. */
export interface WebDocument {
  addEventListener(type: string, listener: Listener, capture: boolean): void;
  removeEventListener(type: string, listener: Listener, capture: boolean): void;
}

function isWebDocument(value: unknown): value is WebDocument {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof Reflect.get(value, 'addEventListener') === 'function' &&
    typeof Reflect.get(value, 'removeEventListener') === 'function'
  );
}

export function getWebDocument(): WebDocument | null {
  if (!isWeb()) {
    return null;
  }

  const target: unknown = Reflect.get(globalThis, 'document');

  return isWebDocument(target) ? target : null;
}

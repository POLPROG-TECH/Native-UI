import { isWeb } from './platform';

export interface WebKeyEvent {
  key?: string;
}

export interface WebEvent extends WebKeyEvent {
  preventDefault: () => void;
  stopPropagation: () => void;
}

type Listener = (event: WebEvent) => void;

/** The package has no DOM types. */
export interface WebElement {
  readonly isConnected: boolean;
  focus: () => void;
}

export interface WebDocument {
  /** The direction of the page, from `<html dir>`. */
  readonly dir: string;
  /** `body` when nothing has the focus. */
  readonly activeElement: WebElement | null;
  readonly body: WebElement | null;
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

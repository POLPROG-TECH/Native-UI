import { useSyncExternalStore } from 'react';

let refusedText: string | null = null;
const listeners = new Set<() => void>();

function publish(text: string | null): void {
  refusedText = text;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  return () => listeners.delete(listener);
}

export function reportRefusedCopy(text: string): void {
  publish(text);
}

export function dismissRefusedCopy(): void {
  publish(null);
}

export function useRefusedCopy(): string | null {
  return useSyncExternalStore(
    subscribe,
    () => refusedText,
    () => null,
  );
}

/** Browsers keep `writeText` on the prototype, so undoing a patch there means removing it. */
function writeTextRestorer(clipboard: Clipboard): () => void {
  const own = Object.getOwnPropertyDescriptor(clipboard, 'writeText');

  return () => {
    if (own) {
      Object.defineProperty(clipboard, 'writeText', own);

      return;
    }

    Reflect.deleteProperty(clipboard, 'writeText');
  };
}

/**
 * Storybook's own "Copy code" buttons offer no callback, so the clipboard is
 * the one place where their failure can be noticed.
 */
export function watchClipboard(clipboard: Clipboard | undefined): () => void {
  if (!clipboard) {
    return () => undefined;
  }

  const restore = writeTextRestorer(clipboard);
  const writeText = clipboard.writeText.bind(clipboard);

  clipboard.writeText = async (text) => {
    try {
      await writeText(text);
    } catch (error) {
      reportRefusedCopy(text);
      throw error;
    }
  };

  return restore;
}

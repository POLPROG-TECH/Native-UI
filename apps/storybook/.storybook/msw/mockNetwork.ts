import type { RequestHandler } from 'msw';
import { setupWorker } from 'msw/browser';
import { defaultHandlers } from './handlers';

/** Resolved against `document.baseURI`, so it also works under the sub-path of GitHub Pages. */
async function startWorker() {
  const worker = setupWorker(...defaultHandlers);
  await worker.start({
    onUnhandledFrame: 'bypass',
    serviceWorker: { url: new URL('mockServiceWorker.js', document.baseURI).toString() },
  });

  return worker;
}

/** On a docs page each story needs its own frame: in one frame they would share the last handlers. */
export const NETWORK_STORY = { inline: false, height: '420px' } as const;

let started: ReturnType<typeof startWorker> | undefined;

/**
 * Answers the requests of a story. Only stories that send some import it, so the
 * other pages neither download MSW nor register its service worker.
 */
export function mockNetwork(...handlers: RequestHandler[]) {
  return async (): Promise<Record<string, never>> => {
    started ??= startWorker();
    const worker = await started;

    worker.resetHandlers();
    worker.use(...handlers);

    return {};
  };
}

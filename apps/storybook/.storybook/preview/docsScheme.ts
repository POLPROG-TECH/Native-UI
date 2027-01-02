import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';
import { getDocsGlobals, setDocsGlobals } from '../../shared/docsGlobals';
import { SCHEME_ATTRIBUTE, globalsOf, schemeForGlobals, watchOsScheme } from '../schemeSync';

function reflectOnDocument(): void {
  document.documentElement.setAttribute(SCHEME_ATTRIBUTE, schemeForGlobals(getDocsGlobals()));
}

function onGlobals(payload: unknown): void {
  setDocsGlobals(globalsOf(payload) ?? getDocsGlobals());
  reflectOnDocument();
}

/* A new object, so the subscribers render again. */
function onOsSchemeChange(): void {
  setDocsGlobals({ ...getDocsGlobals() });
  reflectOnDocument();
}

export function startDocsGlobalsSync(): () => void {
  if (typeof document === 'undefined') {
    return () => undefined;
  }

  const channel = addons.getChannel();
  const stopOsWatch = watchOsScheme(onOsSchemeChange);

  channel.on(SET_GLOBALS, onGlobals);
  channel.on(GLOBALS_UPDATED, onGlobals);
  reflectOnDocument();

  return () => {
    channel.off(SET_GLOBALS, onGlobals);
    channel.off(GLOBALS_UPDATED, onGlobals);
    stopOsWatch();
  };
}

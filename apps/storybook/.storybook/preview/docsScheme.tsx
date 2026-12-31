import { useLayoutEffect, type ComponentProps } from 'react';
import { DocsContainer } from '@storybook/addon-docs/blocks';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';
import {
  getDocsGlobals,
  setDocsGlobals,
  useDocsGlobal,
  useDocsLanguage,
} from '../../shared/docsGlobals';
import { CopyRecovery } from '../docs/CopyRecovery';
import { SCHEME_ATTRIBUTE, globalsOf, schemeForGlobals, watchOsScheme } from '../schemeSync';
import { CHROME_THEMES } from '../theme';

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

/** Docs pages are always left to right, also right after an RTL story in the same iframe. */
export function SchemeDocsContainer(props: ComponentProps<typeof DocsContainer>) {
  const scheme = useDocsGlobal(schemeForGlobals);
  const language = useDocsLanguage();

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = 'ltr';
  }, [language]);

  return (
    <>
      <DocsContainer {...props} theme={CHROME_THEMES[scheme]} />
      <CopyRecovery />
    </>
  );
}

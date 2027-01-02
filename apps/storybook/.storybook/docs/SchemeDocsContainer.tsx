import { useLayoutEffect, type ComponentProps } from 'react';
import { DocsContainer } from '@storybook/addon-docs/blocks';
import { useDocsGlobal, useDocsLanguage } from '../../shared/docsGlobals';
import { schemeForGlobals } from '../schemeSync';
import { CHROME_THEMES } from '../theme';
import { CopyRecovery } from './CopyRecovery';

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

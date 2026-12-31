import type { ReactNode } from 'react';
import { useDocsLanguage, type DocsLanguage } from '../../../shared/docsGlobals';

export function Translated({ lang, children }: { lang: DocsLanguage; children: ReactNode }) {
  const current = useDocsLanguage();

  return current === lang ? <>{children}</> : null;
}

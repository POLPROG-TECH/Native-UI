import { lazy, Suspense } from 'react';
import type { CatalogName } from '../../../shared/componentCatalog';

const ThemeTokens = lazy(async () => {
  const { ThemeTokens: Loaded } = await import('./tokens/ThemeTokens');

  return { default: Loaded };
});

/** Guides share their code with the component pages and do not need the tokens. */
export function LazyThemeTokens({ name }: { name: CatalogName }) {
  return (
    <Suspense fallback={null}>
      <ThemeTokens name={name} />
    </Suspense>
  );
}

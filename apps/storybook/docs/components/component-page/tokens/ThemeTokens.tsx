import { Source } from '@storybook/addon-docs/blocks';
import { providerConfigOf } from '../../../../.storybook/globals/providerConfig';
import { schemeForGlobals } from '../../../../.storybook/schemeSync';
import type { CatalogName } from '../../../../shared/componentCatalog';
import { useDocsGlobals } from '../../../../shared/docsGlobals';
import type { Scheme } from '../../../../shared/scheme';
import { ResolvedThemes, type ThemePair } from '../../search/ResolvedThemes';
import { InlineCode } from '../InlineCode';
import { usePageCopy } from '../pageCopy';
import { tokenGroupsOf } from './componentTokens';
import { SharedTokens, useSharedTokens } from './SharedTokens';
import { TokenGroupTable } from './TokenGroupTable';
import { overrideExample, tokenRowsOf } from './tokenRows';
import './tokens.css';

interface ThemeTokensViewProps {
  name: CatalogName;
  themes: ThemePair;
  scheme: Scheme;
}

function ThemeTokensView({ name, themes, scheme }: ThemeTokensViewProps) {
  const copy = usePageCopy();
  const groups = tokenGroupsOf(name);
  const shared = useSharedTokens(name, themes);
  const theme = themes[scheme];
  const main = groups[0];
  const example = main && overrideExample(main.key, tokenRowsOf(main, theme));

  return (
    <section className="nui-tokens" aria-labelledby="theme-tokens">
      <h2 id="theme-tokens">{copy.tokensTitle}</h2>
      <p>
        <InlineCode text={copy.tokensLead} />
      </p>
      {example ? <Source code={example} language="tsx" /> : null}
      {groups.map((group) => (
        <TokenGroupTable key={group.key} group={group} theme={theme} />
      ))}
      {shared.length > 0 ? (
        <>
          <p>{groups.length > 0 ? copy.sharedLead : copy.sharedOnlyLead}</p>
          <SharedTokens entries={shared} scheme={scheme} />
        </>
      ) : null}
    </section>
  );
}

/** Which tokens of the theme change a component, with the values they have now. */
export function ThemeTokens({ name }: { name: CatalogName }) {
  const globals = useDocsGlobals();

  return (
    <ResolvedThemes config={providerConfigOf(globals)}>
      {(themes) => (
        <ThemeTokensView name={name} themes={themes} scheme={schemeForGlobals(globals)} />
      )}
    </ResolvedThemes>
  );
}

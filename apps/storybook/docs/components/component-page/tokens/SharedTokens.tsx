import { useMemo, type CSSProperties } from 'react';
import type { CatalogName } from '../../../../shared/componentCatalog';
import { SCHEME, type Scheme } from '../../../../shared/scheme';
import type { ThemePair } from '../../search/ResolvedThemes';
import { TOKEN_KIND, type TokenEntry } from '../../search/searchTypes';
import { buildTokenCatalog, tokenValueText } from '../../search/tokens/tokenCatalog';
import { knownKeysOf, tokensReadBy } from '../../search/tokens/tokenUsage';
import { loadUsageSources } from '../../search/tokens/tokenUsageSources';

type SwatchStyle = CSSProperties & { '--swatch': string };

interface SharedTokenProps {
  entry: TokenEntry;
  scheme: Scheme;
}

function SharedToken({ entry, scheme }: SharedTokenProps) {
  if (entry.kind !== TOKEN_KIND.color) {
    return (
      <li>
        <code>{entry.path}</code>
        <span>{tokenValueText(entry)}</span>
      </li>
    );
  }

  const color = scheme === SCHEME.light ? entry.light : entry.dark;
  const swatch: SwatchStyle = { '--swatch': color };

  return (
    <li>
      <i className="nui-tokens-swatch" style={swatch} aria-hidden="true" />
      <code>{entry.path}</code>
      <span>{color}</span>
    </li>
  );
}

export function useSharedTokens(name: CatalogName, { light, dark }: ThemePair): TokenEntry[] {
  return useMemo(() => {
    const catalog = buildTokenCatalog(light, dark);
    const read = tokensReadBy(name, loadUsageSources().components, knownKeysOf(catalog));

    return catalog.filter(({ path }) => read.has(path));
  }, [name, light, dark]);
}

interface SharedTokensProps {
  entries: ReadonlyArray<TokenEntry>;
  scheme: Scheme;
}

export function SharedTokens({ entries, scheme }: SharedTokensProps) {
  return (
    <ul className="nui-tokens-shared">
      {entries.map((entry) => (
        <SharedToken key={entry.path} entry={entry} scheme={scheme} />
      ))}
    </ul>
  );
}

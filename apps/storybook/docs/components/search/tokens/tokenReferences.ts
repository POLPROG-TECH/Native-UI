/* `.storybook/main.ts` loads this file in Node, which resolves an import only with its extension. */
import { TOKEN_KIND, type TokenKind } from '../searchTypes.ts';

export type RawTokenRef = readonly [kind: TokenKind, key: string];

interface ReferencePattern {
  kind: TokenKind;
  /** The token key is the first or the second capture group. */
  pattern: RegExp;
}

/*
 * Keys are checked against the catalog later, so a Button `variant="primary"`
 * never counts as a typography reference.
 */
const REFERENCE_PATTERNS: ReadonlyArray<ReferencePattern> = [
  { kind: TOKEN_KIND.color, pattern: /\bcolors\.([A-Za-z0-9]+)/g },
  {
    kind: TOKEN_KIND.spacing,
    pattern: /\bspacing(?:\.([A-Za-z0-9]+)|\[['"]([A-Za-z0-9]+)['"]\])/g,
  },
  {
    kind: TOKEN_KIND.radius,
    pattern: /\bborderRadius(?:\.([A-Za-z0-9]+)|\[['"]([A-Za-z0-9]+)['"]\])/g,
  },
  {
    kind: TOKEN_KIND.typography,
    pattern: /\btypography(?:\.([A-Za-z0-9]+)|\[['"]([A-Za-z0-9]+)['"]\])/g,
  },
  { kind: TOKEN_KIND.typography, pattern: /\bvariant=["']([A-Za-z0-9]+)["']/g },
];

function refsFor(source: string, { kind, pattern }: ReferencePattern): RawTokenRef[] {
  return [...source.matchAll(pattern)].flatMap((match) => {
    const key = match[1] ?? match[2];

    return key === undefined ? [] : [[kind, key] as const];
  });
}

export function extractRawRefs(source: string): RawTokenRef[] {
  const seen = new Map<string, RawTokenRef>();

  REFERENCE_PATTERNS.flatMap((reference) => refsFor(source, reference)).forEach((ref) => {
    seen.set(`${ref[0]}:${ref[1]}`, ref);
  });

  return [...seen.values()];
}

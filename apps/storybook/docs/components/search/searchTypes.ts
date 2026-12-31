export const TOKEN_KIND = {
  color: 'color',
  spacing: 'spacing',
  radius: 'radius',
  typography: 'typography',
} as const;

export type TokenKind = (typeof TOKEN_KIND)[keyof typeof TOKEN_KIND];

export const RESULT_KIND = { ...TOKEN_KIND, component: 'component' } as const;

export type ResultKind = (typeof RESULT_KIND)[keyof typeof RESULT_KIND];

interface TokenIdentity {
  key: string;
  path: string;
}

export interface ColorToken extends TokenIdentity {
  kind: typeof TOKEN_KIND.color;
  light: string;
  dark: string;
}

export interface ScaleToken extends TokenIdentity {
  kind: typeof TOKEN_KIND.spacing | typeof TOKEN_KIND.radius;
  value: number;
}

export interface TypographyToken extends TokenIdentity {
  kind: typeof TOKEN_KIND.typography;
  fontSize: number;
  lineHeight: number;
  fontWeight: string;
}

export type TokenEntry = ColorToken | ScaleToken | TypographyToken;

export interface ComponentDoc {
  id: string;
  name: string;
  section: string;
  importPath: string;
}

export interface StorybookDocsIndex {
  components: ReadonlyArray<ComponentDoc>;
  docsIdByTitle: ReadonlyMap<string, string>;
}

export const TOKEN_RELATION = { uses: 'uses', documents: 'documents' } as const;

export type TokenRelation = (typeof TOKEN_RELATION)[keyof typeof TOKEN_RELATION];

export interface TokenUsage {
  uses: ReadonlySet<string>;
  documents: ReadonlySet<string>;
}

export type UsageIndex = ReadonlyMap<string, TokenUsage>;

export interface TokenHit {
  entry: TokenEntry;
  score: number;
  href: string | null;
}

export interface MatchedTokenRef {
  path: string;
  relation: TokenRelation;
}

export interface ComponentHit {
  doc: ComponentDoc;
  score: number;
  href: string;
  matchedTokens: ReadonlyArray<MatchedTokenRef>;
}

/** `total` counts the matches before the cap per group. */
export type ResultGroup =
  | { kind: TokenKind; hits: ReadonlyArray<TokenHit>; total: number }
  | { kind: typeof RESULT_KIND.component; hits: ReadonlyArray<ComponentHit>; total: number };

export const LOAD_STATUS = {
  idle: 'idle',
  loading: 'loading',
  ready: 'ready',
  error: 'error',
} as const;

export type AsyncState<T> =
  | { status: typeof LOAD_STATUS.idle }
  | { status: typeof LOAD_STATUS.loading }
  | { status: typeof LOAD_STATUS.ready; data: T }
  | { status: typeof LOAD_STATUS.error };

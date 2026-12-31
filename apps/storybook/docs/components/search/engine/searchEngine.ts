import { scoreFields, toSearchTerms, type SearchFields } from './scoring';
import {
  RESULT_GROUP_ORDER,
  SCORE_WEIGHTS,
  SEARCH_LIMITS,
  STORYBOOK_URLS,
  TOKEN_DOCS_TITLES,
} from '../searchConfig';
import {
  RESULT_KIND,
  TOKEN_KIND,
  TOKEN_RELATION,
  type ComponentDoc,
  type ComponentHit,
  type MatchedTokenRef,
  type ResultGroup,
  type ResultKind,
  type StorybookDocsIndex,
  type TokenEntry,
  type TokenHit,
  type TokenKind,
  type TokenRelation,
  type TokenUsage,
  type UsageIndex,
} from '../searchTypes';

export interface SearchInput {
  tokens: ReadonlyArray<TokenEntry>;
  index: StorybookDocsIndex | null;
  usage: UsageIndex | null;
}

function tokenSearchFields(entry: TokenEntry): SearchFields {
  const names = [entry.key, entry.path];

  if (entry.kind === TOKEN_KIND.color) {
    return { names, values: [entry.light, entry.dark] };
  }

  const value = entry.kind === TOKEN_KIND.typography ? entry.fontSize : entry.value;

  return { names, values: [String(value)] };
}

export function tokenDocsHref(kind: TokenKind, index: StorybookDocsIndex | null): string | null {
  const title = TOKEN_DOCS_TITLES[kind].find((candidate) => index?.docsIdByTitle.has(candidate));
  const id = title === undefined ? undefined : index?.docsIdByTitle.get(title);

  return id === undefined ? null : STORYBOOK_URLS.docsPage(id);
}

function byScore<T extends { score: number }>(a: T, b: T): number {
  return b.score - a.score;
}

export function searchTokens(
  tokens: ReadonlyArray<TokenEntry>,
  terms: ReadonlyArray<string>,
  index: StorybookDocsIndex | null,
): TokenHit[] {
  return tokens
    .map((entry) => ({
      entry,
      score: scoreFields(tokenSearchFields(entry), terms),
      href: tokenDocsHref(entry.kind, index),
    }))
    .filter((hit) => hit.score > 0)
    .sort(byScore);
}

function relationOf(usage: TokenUsage, path: string): TokenRelation | null {
  if (usage.uses.has(path)) {
    return TOKEN_RELATION.uses;
  }

  return usage.documents.has(path) ? TOKEN_RELATION.documents : null;
}

function matchedTokensOf(
  usage: TokenUsage | undefined,
  tokenPaths: ReadonlyArray<string>,
): MatchedTokenRef[] {
  if (usage === undefined) {
    return [];
  }

  return tokenPaths.flatMap((path) => {
    const relation = relationOf(usage, path);

    return relation === null ? [] : [{ path, relation }];
  });
}

function componentHit(
  doc: ComponentDoc,
  terms: ReadonlyArray<string>,
  matchedTokens: ReadonlyArray<MatchedTokenRef>,
): ComponentHit {
  const nameScore = scoreFields({ names: [doc.name], values: [] }, terms);
  const tokenScore =
    matchedTokens.length > 0 ? SCORE_WEIGHTS.componentViaToken + matchedTokens.length : 0;

  return {
    doc,
    score: Math.max(nameScore, tokenScore),
    href: STORYBOOK_URLS.docsPage(doc.id),
    matchedTokens,
  };
}

export function searchComponents(
  input: SearchInput,
  terms: ReadonlyArray<string>,
  tokenHits: ReadonlyArray<TokenHit>,
): ComponentHit[] {
  const tokenPaths = tokenHits.map((hit) => hit.entry.path);
  const docs = input.index?.components ?? [];

  return docs
    .map((doc) => componentHit(doc, terms, matchedTokensOf(input.usage?.get(doc.id), tokenPaths)))
    .filter((hit) => hit.score > 0)
    .sort(byScore);
}

function groupFor(
  kind: ResultKind,
  tokenHits: ReadonlyArray<TokenHit>,
  componentHits: ReadonlyArray<ComponentHit>,
): ResultGroup {
  const limit = SEARCH_LIMITS.maxHitsPerGroup;

  if (kind === RESULT_KIND.component) {
    return { kind, hits: componentHits.slice(0, limit), total: componentHits.length };
  }

  const hits = tokenHits.filter((hit) => hit.entry.kind === kind);

  return { kind, hits: hits.slice(0, limit), total: hits.length };
}

export function searchCatalog(input: SearchInput, query: string): ResultGroup[] {
  const terms = toSearchTerms(query);

  if (terms.length === 0) {
    return [];
  }

  const tokenHits = searchTokens(input.tokens, terms, input.index);
  const componentHits = searchComponents(input, terms, tokenHits);

  return RESULT_GROUP_ORDER.map((kind) => groupFor(kind, tokenHits, componentHits)).filter(
    (group) => group.total > 0,
  );
}

export function countResults(groups: ReadonlyArray<ResultGroup>): number {
  return groups.reduce((sum, group) => sum + group.total, 0);
}

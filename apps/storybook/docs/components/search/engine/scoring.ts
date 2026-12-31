import { SCORE_WEIGHTS } from '../searchConfig';

export interface SearchFields {
  names: ReadonlyArray<string>;
  values: ReadonlyArray<string>;
}

/** Typing "16" has to find the spacing step 16, not every color that starts with those digits. */
const MIN_HEX_PREFIX_LENGTH = 3;

export function toSearchTerms(query: string): string[] {
  return query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter((term) => term.length > 0);
}

function wordsOf(text: string): string[] {
  return text
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .split(/[\s._/'"[\]-]+/)
    .filter((word) => word.length > 0);
}

export function scoreName(field: string, term: string): number {
  const text = field.toLowerCase();

  if (text === term) {
    return SCORE_WEIGHTS.exact;
  }

  if (text.startsWith(term)) {
    return SCORE_WEIGHTS.prefix;
  }

  if (wordsOf(field).some((word) => word.startsWith(term))) {
    return SCORE_WEIGHTS.wordStart;
  }

  return text.includes(term) ? SCORE_WEIGHTS.substring : 0;
}

function withoutHash(text: string): string {
  return text.replace(/^#/, '');
}

export function scoreValue(value: string, term: string): number {
  const isHex = value.startsWith('#');
  const text = withoutHash(value.toLowerCase());
  const bareTerm = withoutHash(term);

  if (bareTerm.length === 0) {
    return 0;
  }

  if (text === bareTerm) {
    return SCORE_WEIGHTS.valueExact;
  }

  const isHexPrefix = isHex && bareTerm.length >= MIN_HEX_PREFIX_LENGTH;

  return isHexPrefix && text.startsWith(bareTerm) ? SCORE_WEIGHTS.valuePrefix : 0;
}

function scoreTerm(fields: SearchFields, term: string): number {
  const nameScores = fields.names.map((name) => scoreName(name, term));
  const valueScores = fields.values.map((value) => scoreValue(value, term));

  return Math.max(0, ...nameScores, ...valueScores);
}

/** 0 when any term misses, so a second word narrows the results. */
export function scoreFields(fields: SearchFields, terms: ReadonlyArray<string>): number {
  const termScores = terms.map((term) => scoreTerm(fields, term));

  if (termScores.length === 0 || termScores.includes(0)) {
    return 0;
  }

  return termScores.reduce((sum, score) => sum + score, 0);
}

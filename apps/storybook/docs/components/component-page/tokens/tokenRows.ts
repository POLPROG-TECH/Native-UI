import type { Theme } from '@polprog/native-ui';
import { isRecord } from '../../../../shared/isRecord';
import type { TokenGroup } from './componentTokens';

export interface TokenRow {
  token: string;
  note: string;
  value: unknown;
}

const MILLISECONDS = 'Ms';
const INDENT = '  ';

function valueAt(theme: Theme, path: ReadonlyArray<string>): unknown {
  return path.reduce<unknown>(
    (value, key) => (isRecord(value) ? value[key] : undefined),
    theme.components,
  );
}

export function tokenRowsOf({ key, notes }: TokenGroup, theme: Theme): TokenRow[] {
  return notes.map(({ token, note }) => ({
    token,
    note,
    value: valueAt(theme, [key, ...token.split('.')]),
  }));
}

/** `null` stands for a token that has no value until the app gives it one. */
export function tokenValueText({ token, value }: TokenRow): string | null {
  if (value === undefined || value === null) {
    return null;
  }

  if (typeof value === 'number') {
    return token.endsWith(MILLISECONDS) ? `${value} ms` : String(value);
  }

  return typeof value === 'string' ? value : JSON.stringify(value);
}

function literalOf(value: unknown): string {
  return typeof value === 'string' ? `'${value}'` : String(value);
}

function isPlain({ value }: TokenRow): boolean {
  return typeof value === 'number' || typeof value === 'string';
}

/** A complete example with the first token of the group, ready to change. */
export function overrideExample(key: string, rows: ReadonlyArray<TokenRow>): string | null {
  const row = rows.find(isPlain);

  if (row === undefined) {
    return null;
  }

  const path = [key, ...row.token.split('.')];
  const nested = path.reduceRight(
    (inner, name) => (inner === '' ? `${name}: ${literalOf(row.value)}` : `${name}: { ${inner} }`),
    '',
  );

  return [
    '<NativeUIProvider',
    `${INDENT}config={{`,
    `${INDENT}${INDENT}components: { ${nested} },`,
    `${INDENT}}}`,
    '>',
  ].join('\n');
}

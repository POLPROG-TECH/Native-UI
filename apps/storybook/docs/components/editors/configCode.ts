const LONGEST_LINE = 80;
const INDENT = '  ';
const PLAIN_KEY = /^[a-z]\w*$/i;

const isNested = (value: unknown): value is object => typeof value === 'object' && value !== null;

function keyCode(key: string): string {
  return PLAIN_KEY.test(key) ? key : `'${key}'`;
}

/** A value as it is written in code, on one line. */
export function valueCode(value: unknown): string {
  if (isNested(value)) {
    const fields = Object.entries(value).map(
      ([key, item]) => `${keyCode(key)}: ${valueCode(item)}`,
    );

    return `{ ${fields.join(', ')} }`;
  }

  return typeof value === 'string' ? `'${value}'` : String(value);
}

function fieldLines(value: object, indent: string): string[] {
  return Object.entries(value).map(([key, item]) =>
    entryCode({ opening: `${keyCode(key)}: `, value: item, closing: ',' }, indent),
  );
}

interface Entry {
  opening: string;
  value: unknown;
  closing: string;
}

/** One entry of an object, on one line when it fits there, like Prettier writes it. */
export function entryCode({ opening, value, closing }: Entry, indent = INDENT): string {
  const line = `${indent}${opening}${valueCode(value)}${closing}`;

  if (!isNested(value) || line.length <= LONGEST_LINE) {
    return line;
  }

  const inner = fieldLines(value, `${indent}${INDENT}`).join('\n');

  return `${indent}${opening}{\n${inner}\n${indent}}${closing}`;
}

/** A complete file that gives the settings to an app. */
export function appThemeCode(imports: ReadonlyArray<string>, lines: ReadonlyArray<string>): string {
  return `import type { ReactNode } from 'react';
import { ${imports.join(', ')} } from '@polprog/native-ui';

const CONFIG: NativeUIConfig = {
${lines.join('\n')}
};

export function AppTheme({ children }: { children: ReactNode }) {
  return <NativeUIProvider config={CONFIG}>{children}</NativeUIProvider>;
}
`;
}

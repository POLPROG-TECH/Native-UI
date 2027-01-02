import { readFileSync } from 'node:fs';
import ts from 'typescript';

const META = 'meta';
const DESCRIPTION_PATH = ['parameters', 'docs', 'description', 'component'];

function textOf(node) {
  if (ts.isStringLiteralLike(node)) {
    return node.text;
  }

  /* Long descriptions are written line by line: `['…', '…'].join('\n')`. */
  if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression)) {
    const lines = node.expression.expression;

    return ts.isArrayLiteralExpression(lines) ? lines.elements.map(textOf).join('\n') : null;
  }

  return null;
}

function objectIn(node) {
  return node.getChildren().reduce((found, child) => {
    return found ?? (ts.isObjectLiteralExpression(child) ? child : objectIn(child));
  }, null);
}

function valueOf(object, key) {
  const property = object?.properties?.find(({ name }) => name?.getText() === key);

  return property?.initializer;
}

function findMeta(file) {
  const declarations = file.statements
    .filter(ts.isVariableStatement)
    .flatMap(({ declarationList }) => declarationList.declarations);

  return declarations.find(({ name }) => name.getText() === META);
}

/** Reads the description of a component from its story file, or `null` without one. */
export function readDescription(storyFile) {
  const source = readFileSync(storyFile, 'utf8');
  const file = ts.createSourceFile(
    storyFile,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const meta = findMeta(file);
  const description = DESCRIPTION_PATH.reduce(valueOf, meta && objectIn(meta));

  return description === undefined ? null : textOf(description);
}

const LINE_KINDS = [
  [/^#{1,6} /, ([marks]) => `heading ${marks.length - 1}`],
  [/^- /, () => 'item'],
  [/^\|/, () => 'row'],
  [/^> /, () => 'quote'],
  [/^```/, () => 'code'],
];

/** The shape of a Markdown text: two translations of one text share it. */
export function outlineOf(markdown) {
  return markdown
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')
    .map((line) => {
      const kind = LINE_KINDS.find(([pattern]) => pattern.test(line));

      return kind === undefined ? 'text' : kind[1](kind[0].exec(line));
    });
}

const INLINE_CODE = /`([^`]+)`/g;

/** Names of props and tokens, which no translation changes. */
export function codeNamesIn(markdown) {
  return [...new Set([...markdown.matchAll(INLINE_CODE)].map(([, code]) => code))].sort();
}

import ts from 'typescript';

const RAW_SUFFIX = '?raw';
const META_NAME = 'meta';
const CODE_PATH = ['parameters', 'docs', 'source', 'code'];

/** `npm install zod`, `npm install @scope/name`: one command names one package. */
const INSTALL_COMMAND_RE = /\bnpm install ((?:@[\w.-]+\/)?[\w.-]*\w)/g;

function parse(text) {
  return ts.createSourceFile('module.tsx', text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
}

function collect(node, visit) {
  const found = visit(node);
  const below = [];

  node.forEachChild((child) => {
    below.push(...collect(child, visit));
  });

  return found === undefined ? below : [found, ...below];
}

function importedNames(sourceFile) {
  return sourceFile.statements.filter(ts.isImportDeclaration).flatMap((declaration) => {
    const module = declaration.moduleSpecifier.text;
    const clause = declaration.importClause;
    const bindings = clause?.namedBindings;
    const named = bindings && ts.isNamedImports(bindings) ? bindings.elements : [];
    const standard = clause?.name ? [{ name: 'default', local: clause.name.text, module }] : [];

    return [
      ...standard,
      ...named.map((element) => ({
        name: (element.propertyName ?? element.name).text,
        local: element.name.text,
        module,
      })),
    ];
  });
}

function importsOf(sourceFile) {
  return new Map(importedNames(sourceFile).map(({ local, module }) => [local, module]));
}

function isExported(statement) {
  return (ts.getCombinedModifierFlags(statement) & ts.ModifierFlags.Export) !== 0;
}

/** Bare (`{ ... }`) or wrapped (`meta.story({ ... })`). */
function storyObject(initializer) {
  const value =
    initializer && ts.isCallExpression(initializer) ? initializer.arguments[0] : initializer;

  return value && ts.isObjectLiteralExpression(value) ? value : undefined;
}

function property(object, name) {
  const properties = object && ts.isObjectLiteralExpression(object) ? object.properties : [];
  const match = properties.find((entry) => entry.name?.getText() === name);

  return match && ts.isPropertyAssignment(match) ? match.initializer : undefined;
}

function propertyAt(object, path) {
  return path.reduce((current, name) => property(current, name), object);
}

function isLiteral(node) {
  return (
    ts.isStringLiteralLike(node) ||
    ts.isNumericLiteral(node) ||
    node.kind === ts.SyntaxKind.TrueKeyword
  );
}

function literalText(node) {
  return ts.isStringLiteralLike(node) ? JSON.stringify(node.text) : node.getText();
}

/**
 * Args with a literal value that changes what is drawn. `false`, `0` and empty
 * texts are what a missing prop means, so an example does not repeat them.
 */
function literalArgs(object) {
  const args = property(object, 'args');

  if (!args || !ts.isObjectLiteralExpression(args)) {
    return new Map();
  }

  return new Map(
    args.properties
      .filter((entry) => ts.isPropertyAssignment(entry) && isLiteral(entry.initializer))
      .map((entry) => [entry.name.getText(), literalText(entry.initializer)])
      .filter(([, value]) => value !== '""' && value !== '0'),
  );
}

function tagNames(node) {
  return node
    ? collect(node, (current) =>
        ts.isJsxOpeningLikeElement(current) ? current.tagName.getText() : undefined,
      )
    : [];
}

function metaObject(sourceFile) {
  const declaration = sourceFile.statements
    .filter(ts.isVariableStatement)
    .flatMap((statement) => [...statement.declarationList.declarations])
    .find(({ name }) => name.getText() === META_NAME);

  return storyObject(declaration?.initializer);
}

export function readStories(text) {
  const sourceFile = parse(text);
  const imports = importsOf(sourceFile);
  const meta = metaObject(sourceFile);

  return sourceFile.statements
    .filter((statement) => ts.isVariableStatement(statement) && isExported(statement))
    .flatMap((statement) => [...statement.declarationList.declarations])
    .map((declaration) => {
      const story = storyObject(declaration.initializer);
      const code = propertyAt(story, CODE_PATH) ?? propertyAt(meta, CODE_PATH);
      const copied = code ? imports.get(code.getText()) : undefined;

      return {
        exportName: declaration.name.getText(),
        rendered: tagNames(property(story, 'render') ?? property(meta, 'render')).map((name) => ({
          component: name,
          module: imports.get(name),
        })),
        copied: copied?.endsWith(RAW_SUFFIX) ? copied.slice(0, -RAW_SUFFIX.length) : undefined,
        args: literalArgs(story),
      };
    });
}

/** `[...].join('\n')`, the way story files write a text of several lines. */
function joinedLines(node) {
  const isJoin =
    ts.isCallExpression(node) &&
    ts.isPropertyAccessExpression(node.expression) &&
    node.expression.name.text === 'join' &&
    ts.isArrayLiteralExpression(node.expression.expression);

  if (!isJoin) {
    return undefined;
  }

  return node.expression.expression.elements
    .map((element) => (ts.isStringLiteralLike(element) ? element.text : element.getText()))
    .join('\n');
}

function descriptionLine(node) {
  const isLine =
    ts.isPropertyAssignment(node) &&
    ts.isStringLiteralLike(node.initializer) &&
    node.parent.parent.name?.getText() === 'description';

  return isLine ? node.initializer.text : undefined;
}

export function readDescriptions(text) {
  return collect(parse(text), (node) => joinedLines(node) ?? descriptionLine(node));
}

export function readInstallCommands(text) {
  const commands = readDescriptions(text).flatMap((description) => [
    ...description.matchAll(INSTALL_COMMAND_RE),
  ]);

  return new Set(commands.map(([, name]) => name));
}

export function readPublicApiImports(text) {
  return collect(parse(text), (node) => {
    if (!ts.isPropertyAssignment(node) || node.name.getText() !== 'publicApi') {
      return undefined;
    }

    return property(node.initializer, 'imports')?.elements.map((element) => element.text);
  }).flat();
}

export function readImports(code) {
  return importedNames(parse(code)).map(({ name, module }) => ({ name, module }));
}

export function isImportOnly(code) {
  return parse(code).statements.every(ts.isImportDeclaration);
}

function isEmptyFunction(node) {
  return (
    (ts.isArrowFunction(node) || ts.isFunctionExpression(node)) &&
    ts.isBlock(node.body) &&
    node.body.statements.length === 0
  );
}

function shownProps(sourceFile) {
  const entries = collect(sourceFile, (node) => {
    if (ts.isBindingElement(node) && node.initializer && isLiteral(node.initializer)) {
      return [(node.propertyName ?? node.name).getText(), literalText(node.initializer)];
    }

    if (!ts.isJsxAttribute(node)) {
      return undefined;
    }

    const value =
      node.initializer && ts.isJsxExpression(node.initializer)
        ? node.initializer.expression
        : node.initializer;

    if (!value) {
      return [node.name.getText(), 'true'];
    }

    return isLiteral(value) ? [node.name.getText(), literalText(value)] : undefined;
  });

  return entries.map(([name, value]) => `${name}=${value}`);
}

export function readExample(text) {
  const sourceFile = parse(text);

  return {
    exports: sourceFile.statements
      .filter(
        (statement) =>
          !ts.isInterfaceDeclaration(statement) && !ts.isTypeAliasDeclaration(statement),
      )
      .filter((statement) => isExported(statement) || ts.isExportAssignment(statement))
      .map((statement) => statement.name?.text ?? statement.getText().split('\n')[0]),
    modules: sourceFile.statements
      .filter(ts.isImportDeclaration)
      .map((declaration) => declaration.moduleSpecifier.text),
    silentCallbacks: collect(sourceFile, (node) =>
      isEmptyFunction(node)
        ? sourceFile.getLineAndCharacterOfPosition(node.getStart()).line + 1
        : undefined,
    ),
    shownProps: new Set(shownProps(sourceFile)),
  };
}

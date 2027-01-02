import ts from 'typescript';

/** A token of a component, such as `gap` or `sm.minHeight`, and its comment in the library. */
export interface TokenNote {
  token: string;
  note: string;
}

export type TokenNotes = Readonly<Record<string, ReadonlyArray<TokenNote>>>;

const ROOT_TYPE = 'ComponentTokens';
const SPACES = /\s+/g;

interface Declarations {
  interfaces: Map<string, ts.InterfaceDeclaration>;
  aliases: Map<string, ts.TypeNode>;
}

function collectDeclarations(sources: ReadonlyArray<string>): Declarations {
  const declarations: Declarations = { interfaces: new Map(), aliases: new Map() };

  sources.forEach((source) => {
    const file = ts.createSourceFile('tokens.ts', source, ts.ScriptTarget.Latest, true);

    file.forEachChild((node) => {
      if (ts.isInterfaceDeclaration(node)) {
        declarations.interfaces.set(node.name.text, node);
      } else if (ts.isTypeAliasDeclaration(node)) {
        declarations.aliases.set(node.name.text, node.type);
      }
    });
  });

  return declarations;
}

function typeNameOf(type: ts.TypeNode | undefined): string | undefined {
  return type !== undefined && ts.isTypeReferenceNode(type) ? type.typeName.getText() : undefined;
}

function membersOf(name: string, all: Declarations): ts.PropertySignature[] {
  const declaration = all.interfaces.get(name);

  if (declaration === undefined) {
    return [];
  }

  const inherited = (declaration.heritageClauses ?? [])
    .flatMap(({ types }) => types.map(({ expression }) => expression.getText()))
    .flatMap((parent) => membersOf(parent, all));

  return [...inherited, ...declaration.members.filter(ts.isPropertySignature)];
}

function noteOf(member: ts.PropertySignature): string {
  return ts
    .getJSDocCommentsAndTags(member)
    .filter(ts.isJSDoc)
    .map(({ comment }) => ts.getTextOfJSDocComment(comment) ?? '')
    .join(' ')
    .replace(SPACES, ' ')
    .trim();
}

function notesOf(typeName: string, all: Declarations, prefix = ''): TokenNote[] {
  return membersOf(typeName, all)
    .filter((member) => ts.getJSDocDeprecatedTag(member) === undefined)
    .flatMap((member) => {
      const token = `${prefix}${member.name.getText()}`;
      const nested = typeNameOf(member.type);

      return nested !== undefined && all.interfaces.has(nested)
        ? notesOf(nested, all, `${token}.`)
        : [{ token, note: noteOf(member) }];
    });
}

function rootInterfaces({ aliases }: Declarations): string[] {
  const root = aliases.get(ROOT_TYPE);

  if (root === undefined || !ts.isIntersectionTypeNode(root)) {
    throw new Error(`${ROOT_TYPE} is no longer an intersection of token groups`);
  }

  return root.types.flatMap((type) => typeNameOf(type) ?? []);
}

/** Reads the token types of the library without compiling them. Retired tokens are left out. */
export function readTokenNotes(sources: ReadonlyArray<string>): TokenNotes {
  const all = collectDeclarations(sources);
  const groups = rootInterfaces(all).flatMap((name) => membersOf(name, all));

  return Object.fromEntries(
    groups.map((group) => [group.name.getText(), notesOf(typeNameOf(group.type) ?? '', all)]),
  );
}

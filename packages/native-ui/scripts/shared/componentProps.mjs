import ts from 'typescript';

export const PROP_KIND = {
  boolean: 'boolean',
  number: 'number',
  text: 'text',
  choice: 'choice',
  callback: 'callback',
  other: 'other',
};

const KIND_BY_FLAG = [
  [ts.TypeFlags.StringLiteral, PROP_KIND.choice],
  [ts.TypeFlags.BooleanLike, PROP_KIND.boolean],
  [ts.TypeFlags.NumberLike, PROP_KIND.number],
  [ts.TypeFlags.StringLike, PROP_KIND.text],
];

function kindOf(type, members) {
  if (type.getCallSignatures().length > 0) {
    return PROP_KIND.callback;
  }

  const match = KIND_BY_FLAG.find(([flag]) => members.every((member) => member.flags & flag));

  return match ? match[1] : PROP_KIND.other;
}

function describeProp(checker, symbol, location) {
  const type = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(symbol, location));
  const members = type.isUnion() ? type.types : [type];
  const kind = kindOf(type, members);

  return {
    name: symbol.getName(),
    kind,
    ...(kind === PROP_KIND.choice && { options: members.map(({ value }) => value) }),
  };
}

export function readComponentProps(program, path, name) {
  const checker = program.getTypeChecker();
  const file = program.getSourceFile(path);
  const module = checker.getSymbolAtLocation(file);
  const exported = new Map(
    (module ? checker.getExportsOfModule(module) : []).map((symbol) => [symbol.getName(), symbol]),
  );
  const props = exported.get(`${name}Props`);

  if (!exported.has(name) || !props) {
    return null;
  }

  return checker
    .getPropertiesOfType(checker.getDeclaredTypeOfSymbol(props))
    .filter(({ declarations }) => declarations?.some((node) => node.getSourceFile() === file))
    .map((symbol) => describeProp(checker, symbol, file));
}

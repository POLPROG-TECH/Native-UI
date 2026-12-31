function writeOut(checker, type) {
  return type.types
    .map((member) => checker.typeToString(member))
    .sort()
    .join(' | ');
}

function isUnionOfLiterals(type) {
  return type.isUnion() && type.types.every((member) => member.isLiteral());
}

export function findUnexportedUnions({ ts, checker, sourceFiles, exportedNames }) {
  const aliases = sourceFiles
    .flatMap((file) => [...file.statements])
    .filter(ts.isTypeAliasDeclaration)
    .filter(({ name }) => !exportedNames.has(name.text));

  return new Map(
    aliases
      .map(({ name }) => [name.text, checker.getTypeAtLocation(name)])
      .filter(([, type]) => isUnionOfLiterals(type))
      .map(([name, type]) => [name, writeOut(checker, type)]),
  );
}

/**
 * Nobody outside the package can look up an unexported name, and a new member
 * would not show in the report.
 */
export function inlineUnions(text, unions) {
  if (unions.size === 0) {
    return text;
  }

  const names = [...unions.keys()].join('|');
  const pattern = new RegExp(`(?:import\\("[^"]+"\\)\\.)?\\b(${names})\\b(\\[\\])?`, 'g');

  return text.replace(pattern, (_match, name, array) =>
    array ? `(${unions.get(name)})[]` : unions.get(name),
  );
}

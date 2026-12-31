const RAW_COMPONENTS = [
  'View',
  'Text',
  'ScrollView',
  'FlatList',
  'SectionList',
  'TouchableOpacity',
  'TouchableHighlight',
  'TouchableWithoutFeedback',
  'Pressable',
];

const HARDCODED = {
  spacing:
    /(?:padding|margin|gap|top|bottom|left|right|paddingHorizontal|paddingVertical|marginHorizontal|marginVertical)\s*:\s*\d+/g,
  colors:
    /(?:color|backgroundColor|borderColor|tintColor|shadowColor)\s*:\s*['"](?:#[0-9a-fA-F]{3,8}|rgba?\([^)]+\))['"]/g,
  fontSize: /fontSize\s*:\s*\d+/g,
  fontWeight: /fontWeight\s*:\s*['"][^'"]+['"]/g,
  borderRadius: /borderRadius\s*:\s*\d+/g,
};

const NUMERIC_SPACING = /theme\.spacing\[\d+\]/g;

const STYLE_SHEET = 'StyleSheet.create';

const NOT_UI =
  /\.(?:test|spec)\.[tj]sx?$|\.d\.ts$|\/(?:__tests__|__mocks__|services?|api|utils?|helpers?|hooks?|types?|constants?|config|store|models?|slices?|reducers?|selectors?)\//;

export function isUiFile(path) {
  return /\.[tj]sx?$/.test(path) && !NOT_UI.test(`/${path}`);
}

function count(content, pattern) {
  return [...content.matchAll(pattern)].length;
}

function importedNames(content, module) {
  const statement = new RegExp(
    `import\\s+\\{([^}]*)\\}\\s+from\\s+['"]${module}(?:/[^'"]*)?['"]`,
    'g',
  );

  return [...content.matchAll(statement)]
    .flatMap(([, names]) => names.split(','))
    .map((name) => name.trim().split(/\s+as\s+/)[0])
    .filter(Boolean);
}

function countRawUsage(content, imported) {
  const components = RAW_COMPONENTS.filter((name) => imported.includes(name)).map((name) => [
    `<${name}>`,
    count(content, new RegExp(`<${name}[\\s/>]`, 'g')),
  ]);
  const styleSheets = imported.includes('StyleSheet') ? count(content, /StyleSheet\.create/g) : 0;

  return Object.fromEntries(
    [...components, [STYLE_SHEET, styleSheets]].filter(([, uses]) => uses > 0),
  );
}

export function auditFile({ path, content }) {
  const reactNativeNames = importedNames(content, 'react-native');

  return {
    path,
    reactNativeImports: reactNativeNames.length,
    nativeUiImports: importedNames(content, '@polprog/native-ui').length,
    rawUsage: countRawUsage(content, reactNativeNames),
    hardcoded: Object.fromEntries(
      Object.entries(HARDCODED).map(([kind, pattern]) => [kind, count(content, pattern)]),
    ),
    numericSpacing: count(content, NUMERIC_SPACING),
  };
}

export function sum(counts) {
  return Object.values(counts).reduce((total, value) => total + value, 0);
}

function percent(part, whole, whenEmpty) {
  return whole > 0 ? (part / whole) * 100 : whenEmpty;
}

export function summarize(files) {
  const total = (read) => files.reduce((sumOfFiles, file) => sumOfFiles + read(file), 0);
  const nativeUiImports = total((file) => file.nativeUiImports);
  const reactNativeImports = total((file) => file.reactNativeImports);
  const hardcoded = Object.fromEntries(
    Object.keys(HARDCODED).map((kind) => [kind, total((file) => file.hardcoded[kind])]),
  );

  return {
    nativeUiImports,
    reactNativeImports,
    styleSheets: total((file) => file.rawUsage[STYLE_SHEET] ?? 0),
    numericSpacing: total((file) => file.numericSpacing),
    hardcoded,
    adoption: percent(nativeUiImports, nativeUiImports + reactNativeImports, 0),
    compliance: percent(nativeUiImports, nativeUiImports + sum(hardcoded), 100),
  };
}

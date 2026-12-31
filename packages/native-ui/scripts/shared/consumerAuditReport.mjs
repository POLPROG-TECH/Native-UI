import { sum, summarize } from './consumerAudit.mjs';

const LIMITS = { rawUsage: 20, hardcoded: 15, numericSpacing: 10 };

const GRADES = [
  ['A', 90],
  ['B', 70],
  ['C', 50],
  ['D', 0],
];

const HARDCODED_NAMES = {
  spacing: 'Spacing (padding/margin/gap)',
  colors: 'Colors (hex/rgb)',
  fontSize: 'Font sizes',
  fontWeight: 'Font weights',
  borderRadius: 'Border radii',
};

const RULE = '─'.repeat(44);

function gradeOf(adoption) {
  return GRADES.find(([, lowest]) => adoption >= lowest)[0];
}

function fileLines(files, { limit, indent, weigh, describe }) {
  const lines = [...files]
    .sort((a, b) => weigh(b) - weigh(a))
    .slice(0, limit)
    .map((file) => `${indent}${describe(file)}`);

  return files.length > limit
    ? [...lines, `${indent}... and ${files.length - limit} more files`]
    : lines;
}

function rawUsageSection(files) {
  if (files.length === 0) {
    return ['Raw React Native usage: none found.'];
  }

  const describe = ({ path, rawUsage }) =>
    `${path}: ${Object.entries(rawUsage)
      .map(([name, uses]) => `${uses} ${name}`)
      .join(', ')}`;

  return [
    'Raw React Native usage (should migrate):',
    ...fileLines(files, {
      limit: LIMITS.rawUsage,
      indent: '  ',
      weigh: ({ rawUsage }) => sum(rawUsage),
      describe,
    }),
  ];
}

function hardcodedSection(files, totals) {
  if (files.length === 0) {
    return ['Hardcoded values: none found.'];
  }

  const describe = ({ path, hardcoded }) => {
    const found = Object.entries(hardcoded).filter(([, uses]) => uses > 0);

    return `${path} (${found.map(([kind, uses]) => `${kind}: ${uses}`).join(', ')})`;
  };

  return [
    'Hardcoded values found:',
    ...Object.entries(totals).map(
      ([kind, uses]) => `  ${HARDCODED_NAMES[kind]}: ${uses} occurrences`,
    ),
    '',
    '  Top offenders:',
    ...fileLines(files, {
      limit: LIMITS.hardcoded,
      indent: '    ',
      weigh: ({ hardcoded }) => sum(hardcoded),
      describe,
    }),
  ];
}

function complianceSection(files, { compliance, numericSpacing, hardcoded }) {
  const numeric = [
    `  ${numericSpacing} numeric spacing accesses (use theme.spacing.md, not theme.spacing[16])`,
    ...fileLines(files, {
      limit: LIMITS.numericSpacing,
      indent: '    ',
      weigh: (file) => file.numericSpacing,
      describe: (file) => `${file.path}: ${file.numericSpacing} occurrences`,
    }),
  ];
  const colors = `  ${hardcoded.colors} direct color hex/rgb values in style objects`;

  return [
    `Token compliance: ${compliance.toFixed(1)}%`,
    ...(numericSpacing > 0 ? numeric : []),
    ...(hardcoded.colors > 0 ? [colors] : []),
  ];
}

export function formatReport(appName, files) {
  const totals = summarize(files);
  const adoption = totals.adoption.toFixed(1);
  const withRawUsage = files.filter(({ rawUsage }) => sum(rawUsage) > 0);
  const withHardcoded = files.filter(({ hardcoded }) => sum(hardcoded) > 0);
  const withNumericSpacing = files.filter(({ numericSpacing }) => numericSpacing > 0);
  const findings = withRawUsage.length + withHardcoded.length + withNumericSpacing.length;

  return [
    '',
    'native-ui consumer audit',
    `  App: ${appName}`,
    `  Score: ${gradeOf(totals.adoption)} (${adoption}%)`,
    '',
    'Adoption metrics:',
    `  native-ui imports: ${totals.nativeUiImports}`,
    `  Raw RN imports: ${totals.reactNativeImports}`,
    `  Adoption rate: ${adoption}%`,
    `  StyleSheet.create calls: ${totals.styleSheets}`,
    '',
    ...rawUsageSection(withRawUsage),
    '',
    ...hardcodedSection(withHardcoded, totals.hardcoded),
    '',
    ...complianceSection(withNumericSpacing, totals),
    '',
    RULE,
    `Files scanned: ${files.length}`,
    `Total issues: ${findings} files with findings`,
    '',
  ].join('\n');
}

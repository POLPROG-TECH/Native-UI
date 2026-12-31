import { isRecord } from '../../../shared/isRecord';

/**
 * `import.meta.glob` keeps a missing file from breaking the build: every number
 * then reads "n/a".
 */
export interface TestStats {
  total: number;
  passed: number;
  suites: number;
}

export interface CoverageStats {
  lines: number;
  branches: number;
  functions: number;
  statements: number;
}

export interface LibraryStats {
  schemaVersion: number;
  version: string;
  generatedAt: string;
  components: number;
  primitives: number;
  documented: number;
  presets: number;
  typeVariants: number;
  stories: number;
  patterns: number;
  tests: TestStats | null;
  coverage: CoverageStats | null;
}

const files = import.meta.glob<{ default: unknown }>('../../../generated/stats.json', {
  eager: true,
});

function isLibraryStats(value: unknown): value is LibraryStats {
  const numeric = [
    'schemaVersion',
    'components',
    'primitives',
    'documented',
    'presets',
    'typeVariants',
    'stories',
    'patterns',
  ];

  return (
    isRecord(value) &&
    typeof value.version === 'string' &&
    numeric.every((key) => typeof value[key] === 'number')
  );
}

function loadStats(): LibraryStats | null {
  const raw = Object.values(files)[0]?.default;

  return isLibraryStats(raw) ? raw : null;
}

export const STATS = loadStats();

export function statValue(pick: (stats: LibraryStats) => number): string | null {
  return STATS ? String(pick(STATS)) : null;
}

export function testsPassed(): string | null {
  return STATS?.tests ? `${STATS.tests.passed} / ${STATS.tests.total}` : null;
}

export const HEALTH_KIND = {
  notMeasured: 'not-measured',
  green: 'green',
  failing: 'failing',
} as const;

export type TestsHealth =
  | { kind: typeof HEALTH_KIND.notMeasured }
  | { kind: typeof HEALTH_KIND.green }
  | { kind: typeof HEALTH_KIND.failing; count: number };

export function testsHealth(): TestsHealth {
  const tests = STATS?.tests;

  if (!tests) {
    return { kind: HEALTH_KIND.notMeasured };
  }

  return tests.passed === tests.total
    ? { kind: HEALTH_KIND.green }
    : { kind: HEALTH_KIND.failing, count: tests.total - tests.passed };
}

export function coverageLines(): string | null {
  return STATS?.coverage ? `${STATS.coverage.lines.toFixed(1)}%` : null;
}

export function documentedExports(): string | null {
  return STATS ? `${STATS.documented} / ${STATS.components + STATS.primitives}` : null;
}

export function coverageWidth(): string {
  return STATS?.coverage ? `${STATS.coverage.lines}%` : '0%';
}

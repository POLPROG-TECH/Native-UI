import { useLocalized, type DocsLanguage } from '../../../shared/docsGlobals';
import {
  coverageLines,
  documentedExports,
  statValue,
  testsPassed,
  type LibraryStats,
} from './stats';

const NOT_MEASURED: Record<DocsLanguage, string> = { en: 'n/a', pl: 'b.d.' };

function Measured({ value }: { value: string | null }) {
  const fallback = useLocalized(NOT_MEASURED);

  return <>{value ?? fallback}</>;
}

type CountKey = {
  [Key in keyof LibraryStats]: LibraryStats[Key] extends number ? Key : never;
}[keyof LibraryStats];

export function StatCount({ of }: { of: CountKey }) {
  return <Measured value={statValue((stats) => stats[of])} />;
}

export function TestsPassed() {
  return <Measured value={testsPassed()} />;
}

export function CoverageLines() {
  return <Measured value={coverageLines()} />;
}

export function DocumentedExports() {
  return <Measured value={documentedExports()} />;
}

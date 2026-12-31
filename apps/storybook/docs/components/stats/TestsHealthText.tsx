import { useLocalized, type DocsLanguage } from '../../../shared/docsGlobals';
import { HEALTH_KIND, testsHealth, type TestsHealth } from './stats';

interface HealthCopy {
  notMeasured: string;
  green: string;
  failing: (count: number) => string;
}

const HEALTH_COPY: Record<DocsLanguage, HealthCopy> = {
  en: {
    notMeasured: 'Run test:report to measure',
    green: 'Whole suite green',
    failing: (count) => `${count} failing`,
  },
  pl: {
    notMeasured: 'Uruchom test:report, aby zmierzyć',
    green: 'Cały zestaw zielony',
    failing: (count) => `Niezaliczone: ${count}`,
  },
};

function describe(health: TestsHealth, copy: HealthCopy): string {
  if (health.kind === HEALTH_KIND.failing) {
    return copy.failing(health.count);
  }

  return health.kind === HEALTH_KIND.green ? copy.green : copy.notMeasured;
}

export function TestsHealthText() {
  const copy = useLocalized(HEALTH_COPY);

  return <>{describe(testsHealth(), copy)}</>;
}

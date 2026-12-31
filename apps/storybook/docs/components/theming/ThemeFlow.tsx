import { useLocalized, type DocsLanguage } from '../../../shared/docsGlobals';
import './themeFlow.css';

interface ThemeFlowCopy {
  input: string;
  system: string;
  resolve: string;
  resolveBody: string;
  theme: string;
  consume: string;
}

const COPY: Record<DocsLanguage, ThemeFlowCopy> = {
  en: {
    input: 'Input',
    system: 'and the system',
    resolve: 'Resolve',
    resolveBody:
      'colors, type scale, spacing, radii, labels and component tokens, with your overrides merged in',
    theme: 'Theme (memoised)',
    consume: 'Consume',
  },
  pl: {
    input: 'Wejście',
    system: 'i systemowe',
    resolve: 'Rozwiązanie',
    resolveBody:
      'kolory, skala pisma, odstępy, promienie, etykiety i tokeny komponentów z Twoimi nadpisaniami',
    theme: 'Motyw (zapamiętany)',
    consume: 'Użycie',
  },
};

const THEME_KEYS = [
  'colors',
  'typography',
  'spacing',
  'borderRadius',
  'elevation',
  'duration',
  'semantic',
  'components',
  'labels',
];

const HOOKS = ['useTheme()', 'useColors()', 'useSemantic()'];

export function ThemeFlow() {
  const copy = useLocalized(COPY);

  return (
    <ol className="nui-flow sb-unstyled">
      <li>
        <strong>{copy.input}</strong>
        <span>
          <code>{'<NativeUIProvider config={...}>'}</code> {copy.system}{' '}
          <code>useColorScheme()</code>
        </span>
      </li>
      <li>
        <strong>{copy.resolve}</strong>
        <span>{copy.resolveBody}</span>
      </li>
      <li className="is-theme">
        <strong>{copy.theme}</strong>
        <span className="nui-flow-chips">
          {THEME_KEYS.map((key) => (
            <code key={key}>{key}</code>
          ))}
        </span>
      </li>
      <li>
        <strong>{copy.consume}</strong>
        <span className="nui-flow-chips">
          {HOOKS.map((hook) => (
            <code key={hook}>{hook}</code>
          ))}
        </span>
      </li>
    </ol>
  );
}

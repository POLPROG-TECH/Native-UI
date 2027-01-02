import { useLocalized, type DocsLanguage } from '../../../shared/docsGlobals';

export interface PageCopy {
  guidelinesLabel: string;
  doTitle: string;
  dontTitle: string;
  tokensTitle: string;
  tokensLead: string;
  sharedLead: string;
  sharedOnlyLead: string;
  groupSize: (count: number) => string;
  token: string;
  value: string;
  notSet: string;
}

const COPY: Record<DocsLanguage, PageCopy> = {
  en: {
    guidelinesLabel: 'Usage guidelines',
    doTitle: 'Do',
    dontTitle: "Don't",
    tokensTitle: 'Theme tokens',
    tokensLead:
      'Change them in the settings of `NativeUIProvider`, and the component changes in the whole app. The values belong to the theme chosen in the toolbar.',
    sharedLead: 'It also reads these tokens, which many components share:',
    sharedOnlyLead: 'It has no tokens of its own and reads these, which many components share:',
    groupSize: (count) => `${count} tokens`,
    token: 'Token',
    value: 'Value',
    notSet: 'not set',
  },
  pl: {
    guidelinesLabel: 'Wytyczne użycia',
    doTitle: 'Zalecane',
    dontTitle: 'Niezalecane',
    tokensTitle: 'Tokeny motywu',
    tokensLead:
      'Zmień je w ustawieniach `NativeUIProvider`, a komponent zmieni się w całej aplikacji. Wartości należą do motywu wybranego na pasku. Opisy pochodzą z kodu biblioteki, więc są po angielsku.',
    sharedLead: 'Korzysta też z tokenów wspólnych dla wielu komponentów:',
    sharedOnlyLead: 'Nie ma własnych tokenów i korzysta ze wspólnych dla wielu komponentów:',
    groupSize: (count) => `liczba tokenów: ${count}`,
    token: 'Token',
    value: 'Wartość',
    notSet: 'nieustawione',
  },
};

export function usePageCopy(): PageCopy {
  return useLocalized(COPY);
}

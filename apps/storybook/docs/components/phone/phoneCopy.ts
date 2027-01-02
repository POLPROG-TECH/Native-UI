import { useLocalized, type DocsLanguage } from '../../../shared/docsGlobals';

interface PhoneCopy {
  open: string;
  title: (component: string) => string;
  lead: string;
  codeLabel: (link: string) => string;
  link: string;
  installed: string;
  install: string;
  howTo: string;
  close: string;
}

const PHONE_COPY: Record<DocsLanguage, PhoneCopy> = {
  en: {
    open: 'On your phone',
    title: (component) => `${component} on your phone`,
    lead: 'Point the camera at the code. The same examples open in the example app, with real touch and the real keyboard.',
    codeLabel: (link) => `QR code with the link ${link}`,
    link: 'Reading this on the phone? Open the app',
    installed: 'The phone needs the example app.',
    install: 'Install it',
    howTo: 'How to get it',
    close: 'Close',
  },
  pl: {
    open: 'Na telefonie',
    title: (component) => `${component} na telefonie`,
    lead: 'Skieruj aparat na kod. Te same przykłady otworzą się w aplikacji przykładowej, z prawdziwym dotykiem i klawiaturą.',
    codeLabel: (link) => `Kod QR z linkiem ${link}`,
    link: 'Czytasz to na telefonie? Otwórz aplikację',
    installed: 'Na telefonie musi być aplikacja przykładowa.',
    install: 'Zainstaluj ją',
    howTo: 'Skąd ją wziąć',
    close: 'Zamknij',
  },
};

export function usePhoneCopy(): PhoneCopy {
  return useLocalized(PHONE_COPY);
}

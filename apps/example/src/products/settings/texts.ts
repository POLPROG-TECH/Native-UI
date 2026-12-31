import { LANGUAGE, type Language } from './settings';

export interface SettingsTexts {
  title: string;
  note: string;
  reset: string;
  notifications: string;
  reminders: string;
  remindersHint: string;
  summary: string;
  summaryHint: string;
  appearance: string;
  colorMode: string;
  light: string;
  dark: string;
  system: string;
  theme: string;
  language: string;
  storage: string;
  offlineFiles: string;
  offlineExplanation: string;
  noOfflineFiles: string;
  deleteFiles: string;
  deleteQuestion: string;
  deleteExplanation: string;
  keepFiles: string;
  done: string;
}

const english: SettingsTexts = {
  title: 'Settings',
  note: 'The settings live only on this screen. The offline files are simulated.',
  reset: 'Reset',
  notifications: 'Notifications',
  reminders: 'Reminders',
  remindersHint: 'One hour before an event',
  summary: 'Weekly summary',
  summaryHint: 'Every Monday by email',
  appearance: 'Appearance',
  colorMode: 'Color mode',
  light: 'Light',
  dark: 'Dark',
  system: 'System',
  theme: 'Theme',
  language: 'Language',
  storage: 'Storage',
  offlineFiles: 'Offline files',
  offlineExplanation: 'Files saved on this device, so you can open them without a connection.',
  noOfflineFiles: 'No files on this device',
  deleteFiles: 'Delete files',
  deleteQuestion: 'Delete offline files?',
  deleteExplanation: 'You will need a connection to open them again.',
  keepFiles: 'Keep files',
  done: 'Done',
};

const polish: SettingsTexts = {
  title: 'Ustawienia',
  note: 'Ustawienia działają tylko na tym ekranie. Pliki offline są przykładowe.',
  reset: 'Przywróć',
  notifications: 'Powiadomienia',
  reminders: 'Przypomnienia',
  remindersHint: 'Godzinę przed wydarzeniem',
  summary: 'Podsumowanie tygodnia',
  summaryHint: 'W każdy poniedziałek e-mailem',
  appearance: 'Wygląd',
  colorMode: 'Tryb kolorów',
  light: 'Jasny',
  dark: 'Ciemny',
  system: 'System',
  theme: 'Motyw',
  language: 'Język',
  storage: 'Pamięć',
  offlineFiles: 'Pliki offline',
  offlineExplanation: 'Pliki zapisane na tym urządzeniu. Otworzysz je bez internetu.',
  noOfflineFiles: 'Brak plików na urządzeniu',
  deleteFiles: 'Usuń pliki',
  deleteQuestion: 'Usunąć pliki offline?',
  deleteExplanation: 'Aby otworzyć je ponownie, potrzebne będzie połączenie z internetem.',
  keepFiles: 'Zostaw pliki',
  done: 'Gotowe',
};

export const TEXTS: Record<Language, SettingsTexts> = {
  [LANGUAGE.english]: english,
  [LANGUAGE.polish]: polish,
};

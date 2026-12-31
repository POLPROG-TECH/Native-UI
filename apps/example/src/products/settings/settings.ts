import type { NativeUIConfig } from '@polprog/native-ui';

export const LANGUAGE = { english: 'en', polish: 'pl' } as const;

export type Language = (typeof LANGUAGE)[keyof typeof LANGUAGE];
export type ColorMode = NonNullable<NativeUIConfig['colorMode']>;
export type ThemeName = Extract<NativeUIConfig['theme'], string>;

export interface Settings {
  hasReminders: boolean;
  hasSummary: boolean;
  colorMode: ColorMode;
  theme: ThemeName;
  language: Language;
  offlineMegabytes: number;
}

export const FIRST_SETTINGS: Settings = {
  hasReminders: true,
  hasSummary: false,
  colorMode: 'system',
  theme: 'default',
  language: LANGUAGE.english,
  offlineMegabytes: 248,
};

export type ChangeSettings = (changes: Partial<Settings>) => void;

export const DOCS_LANGUAGE = { en: 'en', pl: 'pl' } as const;

export type DocsLanguage = (typeof DOCS_LANGUAGE)[keyof typeof DOCS_LANGUAGE];

export const STORY_LOCALE = { ...DOCS_LANGUAGE, es: 'es', de: 'de', ar: 'ar' } as const;

export type StoryLocale = (typeof STORY_LOCALE)[keyof typeof STORY_LOCALE];

export const LOCALE_LABELS: Record<StoryLocale, string> = {
  en: 'English',
  pl: 'Polski',
  es: 'Español',
  de: 'Deutsch',
  ar: 'العربية',
};

export const RTL_LOCALES: ReadonlySet<StoryLocale> = new Set([STORY_LOCALE.ar]);

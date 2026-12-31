import { arLabels, deLabels, esLabels, plLabels, type NativeUILabels } from '@polprog/native-ui';
import type { StoryLocale } from '../../shared/languages';

export interface LibraryLocale {
  bcp47: string;
  labels?: Partial<NativeUILabels>;
}

export const LIBRARY_LOCALES: Record<StoryLocale, LibraryLocale> = {
  en: { bcp47: 'en-US' },
  pl: { bcp47: 'pl-PL', labels: plLabels },
  es: { bcp47: 'es-ES', labels: esLabels },
  de: { bcp47: 'de-DE', labels: deLabels },
  ar: { bcp47: 'ar', labels: arLabels },
};

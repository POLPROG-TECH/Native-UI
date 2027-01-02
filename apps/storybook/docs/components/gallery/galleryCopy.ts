import type { CatalogGroup } from '../../../shared/componentCatalog';
import { useLocalized, type DocsLanguage } from '../../../shared/docsGlobals';

interface GroupCopy {
  title: string;
  lead: string;
}

export interface GalleryCopy {
  jumpTo: string;
  theme: string;
  groups: Record<CatalogGroup, GroupCopy>;
}

export const GALLERY_COPY: Record<DocsLanguage, GalleryCopy> = {
  en: {
    jumpTo: 'Jump to a group',
    theme: 'Theme',
    groups: {
      actions: { title: 'Actions', lead: 'What starts something.' },
      textFields: { title: 'Text fields', lead: 'What people type, and the words around it.' },
      selection: { title: 'Selection', lead: 'What people choose from what you offer.' },
      navigation: { title: 'Navigation', lead: 'How people move around the app.' },
      overlays: { title: 'Overlays', lead: 'What opens above the screen and closes again.' },
      lists: { title: 'Lists', lead: 'Rows, groups of rows and what can be done with them.' },
      feedback: { title: 'Feedback', lead: 'What the app says back.' },
      display: { title: 'Display', lead: 'People, numbers and states at a glance.' },
      layout: { title: 'Layout', lead: 'What holds the content of a screen.' },
      primitives: { title: 'Primitives', lead: 'The parts that everything above is made of.' },
    },
  },
  pl: {
    jumpTo: 'Przejdź do grupy',
    theme: 'Motyw',
    groups: {
      actions: { title: 'Akcje', lead: 'To, co coś uruchamia.' },
      textFields: { title: 'Pola tekstowe', lead: 'To, co się wpisuje, i słowa dookoła.' },
      selection: { title: 'Wybór', lead: 'To, co wybiera się z gotowych możliwości.' },
      navigation: { title: 'Nawigacja', lead: 'Sposób poruszania się po aplikacji.' },
      overlays: { title: 'Okna i nakładki', lead: 'To, co otwiera się nad ekranem i się zamyka.' },
      lists: { title: 'Listy', lead: 'Wiersze, ich grupy i to, co można z nimi zrobić.' },
      feedback: { title: 'Komunikaty', lead: 'To, co aplikacja odpowiada.' },
      display: { title: 'Prezentacja', lead: 'Osoby, liczby i stany na pierwszy rzut oka.' },
      layout: { title: 'Układ', lead: 'To, co trzyma treść ekranu.' },
      primitives: {
        title: 'Elementy bazowe',
        lead: 'Części, z których powstało wszystko powyżej.',
      },
    },
  },
};

export function useGalleryCopy(): GalleryCopy {
  return useLocalized(GALLERY_COPY);
}

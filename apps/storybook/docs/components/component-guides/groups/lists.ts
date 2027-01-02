import type { GuidesOf } from '../guideTypes';

export const LISTS_GUIDES: GuidesOf<'lists'> = {
  ListItem: {
    en: {
      summary: 'A row with a title, a value and something at its end.',
      do: [
        'Put rows into a `ListSection`, which draws the card and the lines.',
        'Leave the chevron for rows that open something.',
      ],
      dont: [
        'Do not put two controls into one row: the whole row is one target.',
        'Do not write a paragraph into `subtitle`.',
      ],
    },
    pl: {
      summary: 'Wiersz z tytułem, wartością i czymś na końcu.',
      do: [
        'Umieść wiersze w `ListSection`, która rysuje kartę i linie.',
        'Strzałkę zostaw dla wierszy, które coś otwierają.',
      ],
      dont: [
        'Nie dawaj dwóch kontrolek w jednym wierszu, bo cały wiersz to jeden cel dotyku.',
        'Nie wpisuj akapitu do `subtitle`.',
      ],
    },
  },
  ListSection: {
    en: {
      summary: 'A card of rows with a title above and a note below.',
      do: [
        'Put three to seven related rows into one section.',
        'Explain a setting in `footer` instead of in each row.',
      ],
      dont: [
        'Do not draw lines between the rows yourself.',
        'Do not make a section of one row without a title.',
      ],
    },
    pl: {
      summary: 'Karta wierszy z tytułem nad nią i notatką pod nią.',
      do: [
        'Umieść w jednej sekcji od trzech do siedmiu powiązanych wierszy.',
        'Wyjaśnij ustawienie w `footer`, a nie w każdym wierszu.',
      ],
      dont: [
        'Nie rysuj linii między wierszami samodzielnie.',
        'Nie rób sekcji z jednego wiersza bez tytułu.',
      ],
    },
  },
  ListHeader: {
    en: {
      summary: 'The large title of a list or a settings screen.',
      do: [
        'Use one per screen, at the top of the content.',
        'Say in the subtitle what the screen is for.',
      ],
      dont: [
        'Do not repeat the title of the `HeaderBar`.',
        'Do not use it for a group of rows. That is a `SectionLabel`.',
      ],
    },
    pl: {
      summary: 'Duży tytuł listy albo ekranu ustawień.',
      do: ['Użyj jednego na ekran, na górze treści.', 'W podtytule napisz, do czego służy ekran.'],
      dont: [
        'Nie powtarzaj tytułu z `HeaderBar`.',
        'Nie używaj go do grupy wierszy. Od tego jest `SectionLabel`.',
      ],
    },
  },
  ListSwitchItem: {
    en: {
      summary: 'A row that turns a setting on or off.',
      do: [
        'Explain the effect in `subtitle` when the name is not enough.',
        'Put it into a `ListSection` with other settings.',
      ],
      dont: [
        'Do not open another screen from it.',
        'Do not leave it on when saving fails. Turn it back and say why.',
      ],
    },
    pl: {
      summary: 'Wiersz, który włącza lub wyłącza ustawienie.',
      do: [
        'Wyjaśnij skutek w `subtitle`, gdy nazwa nie wystarcza.',
        'Umieść go w `ListSection` z innymi ustawieniami.',
      ],
      dont: [
        'Nie otwieraj z niego innego ekranu.',
        'Nie zostawiaj go włączonego, gdy zapis się nie uda. Cofnij go i powiedz dlaczego.',
      ],
    },
  },
  SettingsRow: {
    en: {
      summary: 'A settings row with an icon in a colored square.',
      do: [
        'Show the current value in `value`, so nobody has to open the row to see it.',
        'Take `SettingsSwitchRow` for a setting that is on or off.',
      ],
      dont: [
        'Do not mix rows with and without icons in one section.',
        'Do not use `destructive` for anything but deleting or leaving.',
      ],
    },
    pl: {
      summary: 'Wiersz ustawień z ikoną w kolorowym kwadracie.',
      do: [
        'Pokaż obecną wartość w `value`, aby nie trzeba było otwierać wiersza.',
        'Dla ustawienia włącz lub wyłącz weź `SettingsSwitchRow`.',
      ],
      dont: [
        'Nie mieszaj w jednej sekcji wierszy z ikoną i bez niej.',
        'Nie używaj `destructive` do niczego poza usuwaniem i wyjściem.',
      ],
    },
  },
  SwipeableRow: {
    en: {
      summary: 'A row that uncovers actions when it is swiped.',
      do: [
        'Offer the same actions in the details of the item: nobody can see a swipe.',
        'Set `fullSwipe={false}` when the action cannot be undone.',
      ],
      dont: [
        'Do not put more than two or three actions on one side.',
        'Do not delete without a way back. Offer "Undo" in a `Toast`.',
      ],
    },
    pl: {
      summary: 'Wiersz, który po przesunięciu odsłania akcje.',
      do: [
        'Daj te same akcje w szczegółach elementu, bo przesunięcia nie widać.',
        'Ustaw `fullSwipe={false}`, gdy akcji nie da się cofnąć.',
      ],
      dont: [
        'Nie dawaj więcej niż dwóch lub trzech akcji po jednej stronie.',
        'Nie usuwaj bez możliwości powrotu. Daj „Cofnij” w `Toast`.',
      ],
    },
  },
  ReorderableList: {
    en: {
      summary: 'Rows that people put in their own order.',
      do: [
        'Show the `handle` in every row, so the order looks changeable.',
        'Save the order from `onReorder` as your `data`.',
      ],
      dont: [
        'Do not use it for a long list: it does not scroll while a row is dragged.',
        'Do not leave out `itemLabel`: a screen reader names the handle with it.',
      ],
    },
    pl: {
      summary: 'Wiersze, które można ułożyć po swojemu.',
      do: [
        'Pokaż `handle` w każdym wierszu, aby było widać, że kolejność da się zmienić.',
        'Zapisz kolejność z `onReorder` jako `data`.',
      ],
      dont: [
        'Nie używaj go do długiej listy, bo nie przewija się podczas przeciągania.',
        'Nie pomijaj `itemLabel`, bo czytnik ekranu nazywa nim uchwyt.',
      ],
    },
  },
  AnimatedList: {
    en: {
      summary: 'Rows that move to their new places when the data changes.',
      do: [
        'Give each row a key that stays the same as long as the row exists.',
        'Use it for short lists that change while someone looks at them.',
      ],
      dont: [
        'Do not use the index as the key.',
        'Do not draw hundreds of rows with it. Take a `FlatList`.',
      ],
    },
    pl: {
      summary: 'Wiersze, które po zmianie danych przechodzą na nowe miejsca.',
      do: [
        'Nadaj każdemu wierszowi klucz, który nie zmienia się, dopóki wiersz istnieje.',
        'Używaj jej do krótkich list, które zmieniają się na oczach użytkownika.',
      ],
      dont: ['Nie używaj indeksu jako klucza.', 'Nie rysuj nią setek wierszy. Weź `FlatList`.'],
    },
  },
};

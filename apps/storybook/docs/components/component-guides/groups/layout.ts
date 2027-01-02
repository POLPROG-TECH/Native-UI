import type { GuidesOf } from '../guideTypes';

export const LAYOUT_GUIDES: GuidesOf<'layout'> = {
  Card: {
    en: {
      summary: 'A surface that holds things that belong together.',
      do: [
        'Make the whole card one target with `onPress` when it opens something.',
        'Keep the same padding in all cards of a screen.',
      ],
      dont: [
        'Do not put a card into a card.',
        'Do not put buttons into a pressable card: one press would mean two things.',
      ],
    },
    pl: {
      summary: 'Powierzchnia, która trzyma razem to, co do siebie należy.',
      do: [
        'Zrób z całej karty jeden cel przez `onPress`, gdy coś otwiera.',
        'Trzymaj ten sam odstęp we wszystkich kartach ekranu.',
      ],
      dont: [
        'Nie wkładaj karty do karty.',
        'Nie wkładaj przycisków do klikalnej karty, bo jedno naciśnięcie znaczyłoby dwie rzeczy.',
      ],
    },
  },
  Section: {
    en: {
      summary: 'A part of a screen with a title and one action.',
      do: [
        'Put "See all" into `action` when the section shows only the beginning.',
        'Keep the title short: it is a heading for screen readers.',
      ],
      dont: [
        'Do not nest sections. Split the screen.',
        'Do not use it around settings rows. That is a `ListSection`.',
      ],
    },
    pl: {
      summary: 'Część ekranu z tytułem i jedną akcją.',
      do: [
        'Daj „Zobacz wszystko” w `action`, gdy sekcja pokazuje tylko początek.',
        'Trzymaj krótki tytuł, bo to nagłówek dla czytników ekranu.',
      ],
      dont: [
        'Nie zagnieżdżaj sekcji. Podziel ekran.',
        'Nie otaczaj nim wierszy ustawień. Od tego jest `ListSection`.',
      ],
    },
  },
  Accordion: {
    en: {
      summary: 'A section that opens and closes.',
      do: [
        'Use it for details that few people need: questions, conditions.',
        'Make the title answer "what is inside?".',
      ],
      dont: [
        'Do not hide in it what everybody has to read.',
        'Do not hide a form error in a closed section. Open it.',
      ],
    },
    pl: {
      summary: 'Sekcja, która się otwiera i zamyka.',
      do: [
        'Używaj jej na szczegóły, których potrzebuje niewiele osób: pytania, warunki.',
        'Niech tytuł odpowiada na pytanie „co jest w środku?”.',
      ],
      dont: [
        'Nie chowaj w niej tego, co każdy musi przeczytać.',
        'Nie chowaj błędu formularza w zamkniętej sekcji. Otwórz ją.',
      ],
    },
  },
  ScreenContainer: {
    en: {
      summary: 'The frame of a screen: margins, safe area and width on tablets.',
      do: [
        'Use it once, as the outermost element of a screen.',
        'Name in `edges` the sides that no bar covers.',
      ],
      dont: ['Do not add the same inset again inside it.', 'Do not set a width for phones in it.'],
    },
    pl: {
      summary: 'Rama ekranu: marginesy, bezpieczny obszar i szerokość na tabletach.',
      do: [
        'Użyj jej raz, jako najbardziej zewnętrznego elementu ekranu.',
        'W `edges` podaj strony, których nie zasłania żaden pasek.',
      ],
      dont: [
        'Nie dodawaj w środku tego samego marginesu drugi raz.',
        'Nie ustawiaj w niej szerokości dla telefonów.',
      ],
    },
  },
  KeyboardLiftedFooter: {
    en: {
      summary: 'Keeps the buttons of a form above the keyboard.',
      do: [
        'Put the main action of a form into it, below the scrolling part.',
        'On iOS keep a `KeyboardAvoidingView` around the screen.',
      ],
      dont: [
        'Do not turn it on twice, in the screen and inside a sheet.',
        'Do not put more than one row of buttons into it: the form needs the room.',
      ],
    },
    pl: {
      summary: 'Trzyma przyciski formularza nad klawiaturą.',
      do: [
        'Umieść w nim główną akcję formularza, pod przewijaną częścią.',
        'Na iOS zostaw wokół ekranu `KeyboardAvoidingView`.',
      ],
      dont: [
        'Nie włączaj go dwa razy, na ekranie i w arkuszu.',
        'Nie dawaj w nim więcej niż jednego rzędu przycisków, bo formularz potrzebuje miejsca.',
      ],
    },
  },
};

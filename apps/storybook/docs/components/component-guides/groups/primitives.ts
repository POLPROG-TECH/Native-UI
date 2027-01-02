import type { GuidesOf } from '../guideTypes';

export const PRIMITIVES_GUIDES: GuidesOf<'primitives'> = {
  Text: {
    en: {
      summary: 'Text in the sizes and colors of the theme.',
      do: [
        'Choose a `variant` by its role, and the theme sets the size.',
        'Let the text grow with the setting of the phone.',
      ],
      dont: [
        'Do not write sizes and colors into `style`.',
        'Do not use it for titles of sections. That is a `Heading`.',
      ],
    },
    pl: {
      summary: 'Tekst w rozmiarach i kolorach motywu.',
      do: [
        'Wybierz `variant` według roli, a rozmiar ustawi motyw.',
        'Pozwól tekstowi rosnąć razem z ustawieniem telefonu.',
      ],
      dont: [
        'Nie wpisuj rozmiarów ani kolorów do `style`.',
        'Nie używaj go do tytułów sekcji. Od tego jest `Heading`.',
      ],
    },
  },
  Heading: {
    en: {
      summary: 'A title that screen readers can jump to.',
      do: [
        'Use one level 1 per screen and smaller ones below it.',
        'Write titles that make sense when read one after another.',
      ],
      dont: [
        'Do not choose the level by its size alone.',
        'Do not use it to make a number large. Take a `Text` variant.',
      ],
    },
    pl: {
      summary: 'Tytuł, do którego mogą przeskoczyć czytniki ekranu.',
      do: [
        'Daj jeden poziom 1 na ekran, a niżej mniejsze.',
        'Pisz tytuły, które mają sens czytane jeden po drugim.',
      ],
      dont: [
        'Nie wybieraj poziomu tylko po rozmiarze.',
        'Nie powiększaj nim liczby. Weź wariant `Text`.',
      ],
    },
  },
  SectionLabel: {
    en: {
      summary: 'A small uppercase title above a group of rows.',
      do: ['Put it above rows that have no `ListSection` title.', 'Keep it to one or two words.'],
      dont: [
        'Do not write a sentence in it: uppercase is hard to read.',
        'Do not use it above a form field. That is a `FieldLabel`.',
      ],
    },
    pl: {
      summary: 'Mały tytuł wielkimi literami nad grupą wierszy.',
      do: [
        'Umieść go nad wierszami, które nie mają tytułu z `ListSection`.',
        'Ogranicz go do jednego lub dwóch słów.',
      ],
      dont: [
        'Nie pisz w nim zdania, bo wielkie litery trudno się czyta.',
        'Nie używaj go nad polem formularza. Od tego jest `FieldLabel`.',
      ],
    },
  },
  MarqueeText: {
    en: {
      summary: 'One line that scrolls when it does not fit.',
      do: [
        'Use it for names that lose their meaning when cut: a song, a stop.',
        'Keep one moving line on a screen.',
      ],
      dont: [
        'Do not put instructions into it: people read at their own speed.',
        'Do not use it where a second line fits.',
      ],
    },
    pl: {
      summary: 'Jedna linia, która przewija się, gdy się nie mieści.',
      do: [
        'Używaj go do nazw, które po ucięciu tracą sens: piosenki, przystanku.',
        'Zostaw jedną ruchomą linię na ekranie.',
      ],
      dont: [
        'Nie wpisuj do niego instrukcji, bo każdy czyta we własnym tempie.',
        'Nie używaj go tam, gdzie zmieści się druga linia.',
      ],
    },
  },
  Box: {
    en: {
      summary: 'A view that takes spacing, color and corners from the theme.',
      do: [
        'Use its props `p`, `bg` and `radius` instead of numbers in `style`.',
        'Use it as the base of your own components.',
      ],
      dont: [
        'Do not space children with margins. Take a `Stack`.',
        'Do not rebuild a `Card` with it.',
      ],
    },
    pl: {
      summary: 'Widok, który bierze odstępy, kolor i rogi z motywu.',
      do: [
        'Używaj właściwości `p`, `bg` i `radius` zamiast liczb w `style`.',
        'Używaj go jako podstawy własnych komponentów.',
      ],
      dont: ['Nie rozsuwaj elementów marginesami. Weź `Stack`.', 'Nie odtwarzaj nim `Card`.'],
    },
  },
  Stack: {
    en: {
      summary: 'Things in a column or a row with an even gap.',
      do: ['Set the distance once with `gap`.', 'Turn on `wrap` in a row that may not fit.'],
      dont: [
        'Do not add margins to the children as well.',
        'Do not scroll a long list with it. Take a `FlatList`.',
      ],
    },
    pl: {
      summary: 'Elementy w kolumnie albo rzędzie z równym odstępem.',
      do: [
        'Ustaw odległość raz, przez `gap`.',
        'Włącz `wrap` w rzędzie, który może się nie zmieścić.',
      ],
      dont: [
        'Nie dodawaj elementom dodatkowych marginesów.',
        'Nie przewijaj nim długiej listy. Weź `FlatList`.',
      ],
    },
  },
  Divider: {
    en: {
      summary: 'A thin line between things.',
      do: [
        'Use `inset` to line it up with the text of a row.',
        'Try more space first: often no line is needed.',
      ],
      dont: [
        'Do not put one under the last row.',
        'Do not use it between rows of a `ListSection`, which draws its own.',
      ],
    },
    pl: {
      summary: 'Cienka linia między elementami.',
      do: [
        'Użyj `inset`, aby wyrównać ją z tekstem wiersza.',
        'Najpierw spróbuj większego odstępu. Często linia nie jest potrzebna.',
      ],
      dont: [
        'Nie dawaj jej pod ostatnim wierszem.',
        'Nie używaj jej w `ListSection`, która rysuje własne linie.',
      ],
    },
  },
  SystemIcon: {
    en: {
      summary: 'The signs of the library: close, check, search and more.',
      do: [
        'Pass it to `icon` as a function, so it takes the color and the size of the state.',
        'Use the icon set of your app for everything else.',
      ],
      dont: [
        'Do not leave it alone as a button. Take an `IconButton` with a name.',
        'Do not use emoji for controls: they look different on every phone.',
      ],
    },
    pl: {
      summary: 'Znaki biblioteki: zamknij, zaznacz, szukaj i inne.',
      do: [
        'Przekaż go do `icon` jako funkcję, aby przejął kolor i rozmiar stanu.',
        'Do wszystkiego innego użyj zestawu ikon swojej aplikacji.',
      ],
      dont: [
        'Nie zostawiaj go samego jako przycisku. Weź `IconButton` z nazwą.',
        'Nie używaj emoji w kontrolkach, bo na każdym telefonie wyglądają inaczej.',
      ],
    },
  },
  PaginationDots: {
    en: {
      summary: 'Shows which page of a few is open.',
      do: [
        'Use it for up to about six pages.',
        'Say the page in text or in a label: "Step 2 of 4".',
      ],
      dont: [
        'Do not make the dots the only way to move on.',
        'Do not use it for the progress of a task. That is a `ProgressBar`.',
      ],
    },
    pl: {
      summary: 'Pokazuje, która z kilku stron jest otwarta.',
      do: [
        'Używaj go do około sześciu stron.',
        'Podaj stronę tekstem albo etykietą: „Krok 2 z 4”.',
      ],
      dont: [
        'Nie rób z kropek jedynego sposobu przejścia dalej.',
        'Nie używaj go do postępu zadania. Od tego jest `ProgressBar`.',
      ],
    },
  },
  PressableScale: {
    en: {
      summary: 'Gives your own element the press of the library.',
      do: [
        'Set `accessibilityRole` and a name: it has none of its own.',
        'Keep the target at least 44 points high.',
      ],
      dont: [
        'Do not build another `Button` or `Card` with it.',
        'Do not scale large areas as much as small ones.',
      ],
    },
    pl: {
      summary: 'Daje własnemu elementowi naciśnięcie z biblioteki.',
      do: [
        'Ustaw `accessibilityRole` i nazwę, bo sam ich nie ma.',
        'Zachowaj cel dotyku o wysokości co najmniej 44 punktów.',
      ],
      dont: [
        'Nie buduj nim drugiego `Button` ani `Card`.',
        'Nie skaluj dużych obszarów tak mocno jak małych.',
      ],
    },
  },
};

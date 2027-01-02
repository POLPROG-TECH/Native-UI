import type { GuidesOf } from '../guideTypes';

export const OVERLAYS_GUIDES: GuidesOf<'overlays'> = {
  Modal: {
    en: {
      summary: 'A dialog that asks for a decision before anything else.',
      do: [
        'Ask about the result in the title and repeat the verb on the button: "Delete invoice?", "Delete".',
        'Put the way out first and the main action last.',
      ],
      dont: [
        'Do not open a dialog from a dialog.',
        'Do not use it for news that needs no answer. That is a `Toast`.',
      ],
    },
    pl: {
      summary: 'Okno, które prosi o decyzję, zanim zrobisz cokolwiek innego.',
      do: [
        'Zapytaj o skutek w tytule i powtórz czasownik na przycisku: „Usunąć fakturę?”, „Usuń”.',
        'Wyjście umieść na początku, a główną akcję na końcu.',
      ],
      dont: [
        'Nie otwieraj okna z okna.',
        'Nie używaj go do wiadomości bez odpowiedzi. Od tego jest `Toast`.',
      ],
    },
  },
  BottomSheet: {
    en: {
      summary: 'A panel from the bottom for filters and short tasks.',
      do: [
        'Use `snapPoints` when people want to see the screen behind it.',
        'Put long content into `BottomSheet.ScrollView`, so a drag still moves the sheet.',
      ],
      dont: [
        'Do not ask for a confirmation in it. That is a `Modal`.',
        'Do not put a long form into it. Open a screen.',
      ],
    },
    pl: {
      summary: 'Panel od dołu na filtry i krótkie zadania.',
      do: [
        'Użyj `snapPoints`, gdy warto widzieć ekran za nim.',
        'Długą treść umieść w `BottomSheet.ScrollView`, aby przeciąganie nadal ruszało arkusz.',
      ],
      dont: [
        'Nie proś w nim o potwierdzenie. Od tego jest `Modal`.',
        'Nie wkładaj do niego długiego formularza. Otwórz ekran.',
      ],
    },
  },
  ActionSheet: {
    en: {
      summary: 'Actions for one thing, in a sheet from the bottom.',
      do: [
        'Name the thing in the title, so people know what they act on.',
        'Put the destructive action last.',
      ],
      dont: [
        'Do not use it to choose a value. That is a `Select`.',
        'Do not list more actions than fit without scrolling.',
      ],
    },
    pl: {
      summary: 'Akcje dla jednej rzeczy, w arkuszu od dołu.',
      do: [
        'Nazwij rzecz w tytule, aby było wiadomo, czego dotyczą akcje.',
        'Akcję usuwającą umieść na końcu.',
      ],
      dont: [
        'Nie używaj go do wyboru wartości. Od tego jest `Select`.',
        'Nie wypisuj więcej akcji, niż zmieści się bez przewijania.',
      ],
    },
  },
  Menu: {
    en: {
      summary: 'A few actions in a card next to their button.',
      do: [
        'Group related actions and keep the destructive one apart.',
        'With `openOn="longPress"`, offer the same actions in a visible place too.',
      ],
      dont: [
        'Do not hide the only important action in it.',
        'Do not put form fields into it. That is a `Popover`.',
      ],
    },
    pl: {
      summary: 'Kilka akcji w karcie obok przycisku.',
      do: [
        'Grupuj powiązane akcje i oddziel tę, która usuwa.',
        'Przy `openOn="longPress"` daj te same akcje także w widocznym miejscu.',
      ],
      dont: [
        'Nie chowaj w nim jedynej ważnej akcji.',
        'Nie wkładaj do niego pól formularza. Od tego jest `Popover`.',
      ],
    },
  },
  Popover: {
    en: {
      summary: 'Any content in a card next to its button.',
      do: [
        'Spread all the trigger props, so the button says that it opens something.',
        'Keep the content short enough to read at a glance.',
      ],
      dont: [
        'Do not build a list of actions in it. That is a `Menu`.',
        'Do not open it without a press.',
      ],
    },
    pl: {
      summary: 'Dowolna treść w karcie obok przycisku.',
      do: [
        'Przekaż wszystkie właściwości wyzwalacza, aby przycisk mówił, że coś otwiera.',
        'Trzymaj treść na tyle krótką, by objąć ją wzrokiem.',
      ],
      dont: [
        'Nie buduj w nim listy akcji. Od tego jest `Menu`.',
        'Nie otwieraj go bez naciśnięcia.',
      ],
    },
  },
  Tooltip: {
    en: {
      summary: 'A short hint for an element, on hover, focus or a long press.',
      do: [
        'Name an icon or explain a short term in a few words.',
        'Give the child its own `accessibilityLabel`.',
      ],
      dont: [
        'Do not put anything essential into it: on a phone most people never see it.',
        'Do not put links or buttons into it: it takes no touches.',
      ],
    },
    pl: {
      summary: 'Krótka podpowiedź dla elementu, po najechaniu, fokusie lub przytrzymaniu.',
      do: [
        'Nazwij ikonę albo wyjaśnij krótki termin w kilku słowach.',
        'Nadaj elementowi w środku własne `accessibilityLabel`.',
      ],
      dont: [
        'Nie wpisuj do niej nic ważnego. Na telefonie większość osób jej nie zobaczy.',
        'Nie wkładaj do niej linków ani przycisków, bo nie przyjmuje dotyku.',
      ],
    },
  },
  InputPrompt: {
    en: {
      summary: 'Asks for one value in a small dialog.',
      do: [
        'Use it for a quick rename or one amount.',
        'Name the value in the title and show an example in `placeholder`.',
      ],
      dont: [
        'Do not ask several questions in a row with it. Build a form.',
        'Do not ask for a password in it.',
      ],
    },
    pl: {
      summary: 'Pyta o jedną wartość w małym oknie.',
      do: [
        'Użyj go do szybkiej zmiany nazwy albo jednej kwoty.',
        'Nazwij wartość w tytule, a w `placeholder` pokaż przykład.',
      ],
      dont: ['Nie zadawaj nim kilku pytań po kolei. Zbuduj formularz.', 'Nie pytaj w nim o hasło.'],
    },
  },
};

import type { GuidesOf } from '../guideTypes';

export const FEEDBACK_GUIDES: GuidesOf<'feedback'> = {
  Toast: {
    en: {
      summary: 'A short message that leaves on its own.',
      do: [
        'Confirm what has happened and offer one action, such as "Undo".',
        'Use `toast.promise` for work that takes a while: one message follows it to the end.',
      ],
      dont: [
        'Do not show an error that needs an answer in it. That is a `Banner` or a `Modal`.',
        'Do not send one message per item. Count them in a single one.',
      ],
    },
    pl: {
      summary: 'Krótka wiadomość, która sama znika.',
      do: [
        'Potwierdź, co się stało, i daj jedną akcję, na przykład „Cofnij”.',
        'Dla dłuższej pracy użyj `toast.promise`. Jedna wiadomość poprowadzi ją do końca.',
      ],
      dont: [
        'Nie pokazuj w nim błędu, który wymaga reakcji. Od tego są `Banner` i `Modal`.',
        'Nie wysyłaj jednej wiadomości na element. Policz je w jednej.',
      ],
    },
  },
  Banner: {
    en: {
      summary: 'A message that stays on the screen until it is settled.',
      do: [
        'Keep it to one or two sentences and put the next step in `action`.',
        'Place it next to what it describes, at the top of the form or the list.',
      ],
      dont: [
        'Do not stack several banners. Merge them or show the most serious one.',
        'Do not use it for "Saved". That is a `Toast`.',
      ],
    },
    pl: {
      summary: 'Wiadomość, która zostaje na ekranie do załatwienia sprawy.',
      do: [
        'Ogranicz ją do jednego lub dwóch zdań, a następny krok daj w `action`.',
        'Umieść ją obok tego, czego dotyczy, na górze formularza albo listy.',
      ],
      dont: [
        'Nie układaj kilku jeden pod drugim. Połącz je albo pokaż najważniejszy.',
        'Nie używaj go do „Zapisano”. Od tego jest `Toast`.',
      ],
    },
  },
  ProgressBar: {
    en: {
      summary: 'Shows how much of a known whole is done.',
      do: [
        'Say what is measured in `accessibilityLabel`.',
        'Write the value next to the bar when the number matters.',
      ],
      dont: [
        'Do not use it when the end is not known. Take a `Spinner`.',
        'Do not tell good from bad by the color alone.',
      ],
    },
    pl: {
      summary: 'Pokazuje, ile znanej całości już jest.',
      do: [
        'W `accessibilityLabel` napisz, co jest mierzone.',
        'Obok paska podaj wartość, gdy liczba ma znaczenie.',
      ],
      dont: [
        'Nie używaj go, gdy nie znasz końca. Weź `Spinner`.',
        'Nie odróżniaj dobrego od złego samym kolorem.',
      ],
    },
  },
  Spinner: {
    en: {
      summary: 'Says that something is loading and the end is not known.',
      do: [
        'Show it only when loading takes longer than a moment.',
        'Say in `label` what is loading when it may take long.',
      ],
      dont: [
        'Do not cover content that can already be read.',
        'Do not use it inside a button. Set `loading` on the `Button`.',
      ],
    },
    pl: {
      summary: 'Mówi, że coś się ładuje i nie wiadomo, jak długo.',
      do: [
        'Pokaż go dopiero, gdy ładowanie trwa dłużej niż chwilę.',
        'W `label` napisz, co się ładuje, jeśli może to potrwać.',
      ],
      dont: [
        'Nie zasłaniaj treści, którą już można czytać.',
        'Nie wkładaj go do przycisku. Ustaw `loading` w `Button`.',
      ],
    },
  },
  Skeleton: {
    en: {
      summary: 'Holds the place of content that is loading.',
      do: [
        'Match the size and the number of the real rows, so nothing jumps.',
        'Take `SkeletonCard` for a card with an avatar and lines.',
      ],
      dont: [
        'Do not show it for data that is there at once.',
        'Do not leave it after an error. Show an `EmptyState` with a retry.',
      ],
    },
    pl: {
      summary: 'Trzyma miejsce treści, która się ładuje.',
      do: [
        'Dopasuj rozmiar i liczbę do prawdziwych wierszy, aby nic nie skakało.',
        'Dla karty z awatarem i liniami weź `SkeletonCard`.',
      ],
      dont: [
        'Nie pokazuj go dla danych, które są od razu.',
        'Nie zostawiaj go po błędzie. Pokaż `EmptyState` z ponowieniem.',
      ],
    },
  },
  EmptyState: {
    en: {
      summary: 'Says why nothing is here and what to do next.',
      do: [
        'Give one action that fills the place, such as "Add entry".',
        'Tell an empty list from an empty search result.',
      ],
      dont: [
        'Do not show it while the data is still loading.',
        'Do not joke about a failure. Say what happened.',
      ],
    },
    pl: {
      summary: 'Mówi, czemu nic tu nie ma i co zrobić dalej.',
      do: [
        'Daj jedną akcję, która wypełni to miejsce, na przykład „Dodaj wpis”.',
        'Odróżnij pustą listę od pustego wyniku wyszukiwania.',
      ],
      dont: [
        'Nie pokazuj go, gdy dane jeszcze się ładują.',
        'Nie żartuj z awarii. Napisz, co się stało.',
      ],
    },
  },
  ErrorBoundary: {
    en: {
      summary: 'Keeps a broken part from taking down the whole app.',
      do: [
        'Put one around each screen or widget that can fail on its own.',
        'Send the error to your reporter in `onError`.',
      ],
      dont: [
        'Do not count on it for requests and event handlers: it sees only rendering.',
        'Do not show the technical message to people.',
      ],
    },
    pl: {
      summary: 'Nie pozwala, by zepsuta część wyłączyła całą aplikację.',
      do: [
        'Otocz nim każdy ekran albo widżet, który może zawieść osobno.',
        'Wyślij błąd do swojego narzędzia w `onError`.',
      ],
      dont: [
        'Nie licz na niego przy zapytaniach i obsłudze zdarzeń. Widzi tylko renderowanie.',
        'Nie pokazuj użytkownikom technicznego komunikatu.',
      ],
    },
  },
  ConfettiOverlay: {
    en: {
      summary: 'A short burst of confetti for a rare success.',
      do: [
        'Keep it for real milestones: a goal, a streak, a first payment.',
        'Say the good news in text too.',
      ],
      dont: [
        'Do not force it on people who asked for less motion.',
        'Do not play it on every visit.',
      ],
    },
    pl: {
      summary: 'Krótki wystrzał konfetti na rzadki sukces.',
      do: [
        'Zostaw je na prawdziwe osiągnięcia: cel, serię, pierwszą płatność.',
        'Dobrą wiadomość podaj też tekstem.',
      ],
      dont: [
        'Nie wymuszaj go u osób, które wybrały mniej ruchu.',
        'Nie odtwarzaj go przy każdej wizycie.',
      ],
    },
  },
};

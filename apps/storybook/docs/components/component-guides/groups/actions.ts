import type { GuidesOf } from '../guideTypes';

export const ACTIONS_GUIDES: GuidesOf<'actions'> = {
  Button: {
    en: {
      summary: 'Runs an action. Five variants, three sizes and a loading state.',
      do: [
        'Use one `primary` button per view, for the most important action.',
        'Name the result: "Save changes" says more than "OK".',
        'Set `loading` while the action runs, so it cannot be sent twice.',
      ],
      dont: [
        'Do not put two `primary` buttons side by side: neither stands out.',
        'Do not use `danger` for going back or dropping a draft. Keep it for what cannot be undone.',
        'Do not disable the button instead of showing what is wrong in the form.',
      ],
    },
    pl: {
      summary: 'Uruchamia akcję. Pięć wariantów, trzy rozmiary i stan ładowania.',
      do: [
        'Daj na widok jeden przycisk `primary`, dla najważniejszej akcji.',
        'Nazwij skutek: „Zapisz zmiany” mówi więcej niż „OK”.',
        'Ustaw `loading` na czas działania, żeby nie dało się wysłać akcji dwa razy.',
      ],
      dont: [
        'Nie stawiaj dwóch przycisków `primary` obok siebie, bo żaden się nie wyróżnia.',
        'Nie używaj `danger` do cofania ani porzucania szkicu. Zostaw go dla działań nieodwracalnych.',
        'Nie wyłączaj przycisku zamiast pokazać, co jest nie tak w formularzu.',
      ],
    },
  },
  IconButton: {
    en: {
      summary: 'A round button with an icon alone, for toolbars and rows.',
      do: [
        'Give it an `accessibilityLabel` that names the action, such as "Delete invoice".',
        'Choose icons people know: close, search, more.',
      ],
      dont: [
        'Do not hide the main action of a screen behind an icon. That is a `Button`.',
        'Do not put many of them in one row. Move the rest into a `Menu`.',
      ],
    },
    pl: {
      summary: 'Okrągły przycisk z samą ikoną, do pasków narzędzi i wierszy.',
      do: [
        'Nadaj mu `accessibilityLabel` z nazwą akcji, na przykład „Usuń fakturę”.',
        'Wybieraj znane ikony: zamknij, szukaj, więcej.',
      ],
      dont: [
        'Nie chowaj głównej akcji ekranu za ikoną. Od tego jest `Button`.',
        'Nie ustawiaj wielu w jednym rzędzie. Resztę przenieś do `Menu`.',
      ],
    },
  },
  ActionTile: {
    en: {
      summary: 'A small tile with an icon and a label, for a grid of shortcuts.',
      do: [
        'Lay two to four tiles in an `HStack`, each with `flex: 1`.',
        'Keep the label to one or two words.',
      ],
      dont: [
        'Do not give every tile another `tone`: color should mean something.',
        'Do not use a tile to choose a value. That is a `Chip` or a `SegmentedControl`.',
      ],
    },
    pl: {
      summary: 'Mały kafelek z ikoną i podpisem, do siatki skrótów.',
      do: [
        'Ułóż od dwóch do czterech kafelków w `HStack`, każdy z `flex: 1`.',
        'Ogranicz podpis do jednego lub dwóch słów.',
      ],
      dont: [
        'Nie nadawaj każdemu kafelkowi innego `tone`. Kolor ma coś znaczyć.',
        'Nie używaj kafelka do wyboru wartości. Od tego są `Chip` i `SegmentedControl`.',
      ],
    },
  },
};

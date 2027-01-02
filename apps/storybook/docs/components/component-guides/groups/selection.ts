import type { GuidesOf } from '../guideTypes';

export const SELECTION_GUIDES: GuidesOf<'selection'> = {
  Select: {
    en: {
      summary: 'One value from a list, opened in a sheet.',
      do: [
        'Use it for about six options or more, and add `searchable` to a long list.',
        'Put the most common options first, or sort them by name.',
      ],
      dont: [
        'Do not hide two or three options in it. Show a `SegmentedControl` or `Radio`.',
        'Do not use it for actions. That is a `Menu`.',
      ],
    },
    pl: {
      summary: 'Jedna wartość z listy otwieranej w arkuszu.',
      do: [
        'Używaj go od około sześciu opcji, a przy długiej liście dodaj `searchable`.',
        'Ustaw najczęstsze opcje na początku albo posortuj je po nazwie.',
      ],
      dont: [
        'Nie chowaj w nim dwóch ani trzech opcji. Pokaż `SegmentedControl` albo `Radio`.',
        'Nie używaj go do akcji. Od tego jest `Menu`.',
      ],
    },
  },
  MultiSelect: {
    en: {
      summary: 'Several values from a list, confirmed together.',
      do: [
        'Keep `commitOn="confirm"` when a change costs a request or cannot be seen behind the sheet.',
        'Set `maxSelected` when there is a limit: the rest turns off and says why.',
      ],
      dont: [
        'Do not use it for a few options that fit on the screen. Show `Chip` or `Checkbox`.',
        'Do not drop chosen options that a search hides. Pass `selectedOptions`.',
      ],
    },
    pl: {
      summary: 'Kilka wartości z listy, zatwierdzanych razem.',
      do: [
        'Zostaw `commitOn="confirm"`, gdy zmiana kosztuje zapytanie albo nie widać jej za arkuszem.',
        'Ustaw `maxSelected`, gdy jest limit. Reszta wyłączy się i powie dlaczego.',
      ],
      dont: [
        'Nie używaj go do kilku opcji, które mieszczą się na ekranie. Pokaż `Chip` albo `Checkbox`.',
        'Nie gub wybranych opcji, których nie ma w wynikach. Przekaż `selectedOptions`.',
      ],
    },
  },
  DatePickerInput: {
    en: {
      summary: 'A date, a time or both, in the picker of the system.',
      do: [
        'Limit the range with `minimumDate` and `maximumDate`, so a wrong date cannot be chosen.',
        'Set `clearable` when the date is optional.',
      ],
      dont: [
        'Do not use it for a year or a month of a card. A `Select` is quicker.',
        'Do not show the stored value yourself: the field writes it for the locale.',
      ],
    },
    pl: {
      summary: 'Data, godzina albo jedno i drugie, w oknie wyboru systemu.',
      do: [
        'Ogranicz zakres przez `minimumDate` i `maximumDate`, aby nie dało się wybrać złej daty.',
        'Ustaw `clearable`, gdy data jest opcjonalna.',
      ],
      dont: [
        'Nie używaj go do roku ani miesiąca karty. Szybszy będzie `Select`.',
        'Nie pokazuj zapisanej wartości samodzielnie. Pole zapisze ją w danym języku.',
      ],
    },
  },
  DateRangePickerInput: {
    en: {
      summary: 'A start and an end that cannot cross.',
      do: [
        'Name both dates in your words: "Check-in" and "Check-out".',
        'Offer common ranges next to it as `Chip`, such as "Last 30 days".',
      ],
      dont: [
        'Do not check the order of the dates again: each picker limits the other.',
        'Do not use it when only one date matters.',
      ],
    },
    pl: {
      summary: 'Początek i koniec, które nie mogą się minąć.',
      do: [
        'Nazwij obie daty po swojemu: „Przyjazd” i „Wyjazd”.',
        'Obok podaj częste zakresy jako `Chip`, na przykład „Ostatnie 30 dni”.',
      ],
      dont: [
        'Nie sprawdzaj kolejności dat drugi raz. Każde pole ogranicza drugie.',
        'Nie używaj go, gdy liczy się tylko jedna data.',
      ],
    },
  },
  Checkbox: {
    en: {
      summary: 'Turns one option on or off in a form.',
      do: [
        'Write the label as a statement that can be true: "Send me the invoice".',
        'Use several for choices that do not exclude each other.',
      ],
      dont: [
        'Do not use it for a setting that works at once. That is a `Switch`.',
        'Do not check consent for the person.',
      ],
    },
    pl: {
      summary: 'Włącza lub wyłącza jedną opcję w formularzu.',
      do: [
        'Napisz etykietę jako zdanie, które może być prawdą: „Wyślij mi fakturę”.',
        'Użyj kilku dla wyborów, które się nie wykluczają.',
      ],
      dont: [
        'Nie używaj go do ustawienia, które działa od razu. Od tego jest `Switch`.',
        'Nie zaznaczaj zgody za użytkownika.',
      ],
    },
  },
  Radio: {
    en: {
      summary: 'One choice out of a few that stay visible.',
      do: [
        'Put the group into a view with the `radiogroup` role and a name.',
        'Select the safest option from the start.',
      ],
      dont: [
        'Do not use a single `Radio`: it cannot be turned off.',
        'Do not list more than about six. Take a `Select`.',
      ],
    },
    pl: {
      summary: 'Jeden wybór z kilku, które cały czas widać.',
      do: [
        'Umieść grupę w widoku z rolą `radiogroup` i nazwą.',
        'Od początku zaznacz najbezpieczniejszą opcję.',
      ],
      dont: [
        'Nie używaj jednego `Radio`, bo nie da się go wyłączyć.',
        'Nie wypisuj więcej niż około sześciu. Weź `Select`.',
      ],
    },
  },
  Switch: {
    en: {
      summary: 'Turns a setting on or off at once.',
      do: [
        'Let it work at once, without a Save button.',
        'Name what is on: "Dark mode", not "Turn on dark mode".',
      ],
      dont: [
        'Do not use it in a form that is sent later. That is a `Checkbox`.',
        'Do not change the label with the state: the switch already shows it.',
      ],
    },
    pl: {
      summary: 'Od razu włącza lub wyłącza ustawienie.',
      do: [
        'Niech działa od razu, bez przycisku zapisu.',
        'Nazwij to, co jest włączone: „Tryb ciemny”, a nie „Włącz tryb ciemny”.',
      ],
      dont: [
        'Nie używaj go w formularzu wysyłanym później. Od tego jest `Checkbox`.',
        'Nie zmieniaj etykiety razem ze stanem. Pokazuje go już przełącznik.',
      ],
    },
  },
  SegmentedControl: {
    en: {
      summary: 'One of two to five short values, side by side.',
      do: [
        'Keep the labels short and of similar length.',
        'Name the group with `accessibilityLabel`.',
      ],
      dont: [
        'Do not put more than five values into it. Take a `Select`.',
        'Do not use it to switch between large views. Those are `Tabs`.',
      ],
    },
    pl: {
      summary: 'Jedna z dwóch do pięciu krótkich wartości, obok siebie.',
      do: [
        'Dobieraj krótkie etykiety o podobnej długości.',
        'Nazwij grupę przez `accessibilityLabel`.',
      ],
      dont: [
        'Nie wkładaj do niego więcej niż pięciu wartości. Weź `Select`.',
        'Nie używaj go do przełączania dużych widoków. Od tego są `Tabs`.',
      ],
    },
  },
  Chip: {
    en: {
      summary: 'A small tag that filters or picks a category.',
      do: [
        'Put chips into a `ChipGroup`, so they wrap and keep their distance.',
        'Show the result of a filter at once.',
      ],
      dont: [
        'Do not use a chip to run an action. That is a `Button`.',
        'Do not show a status with it. That is a `Badge`.',
      ],
    },
    pl: {
      summary: 'Mała etykieta, która filtruje albo wybiera kategorię.',
      do: [
        'Umieść je w `ChipGroup`, aby się zawijały i trzymały odstępy.',
        'Od razu pokazuj wynik filtra.',
      ],
      dont: [
        'Nie uruchamiaj nią akcji. Od tego jest `Button`.',
        'Nie pokazuj nią stanu. Od tego jest `Badge`.',
      ],
    },
  },
  Slider: {
    en: {
      summary: 'A number from a range, chosen by feel.',
      do: [
        'Show the value next to it, or set `showValue`.',
        'Write the value for people with `formatValue`: "40%", "2 h".',
      ],
      dont: [
        'Do not use it when the exact number matters. Take a `NumberInput` or a `Stepper`.',
        'Do not leave it without an `accessibilityLabel`: it has no text of its own.',
      ],
    },
    pl: {
      summary: 'Liczba z zakresu, wybierana na wyczucie.',
      do: [
        'Pokaż wartość obok albo ustaw `showValue`.',
        'Zapisz wartość po ludzku dzięki `formatValue`: „40%”, „2 h”.',
      ],
      dont: [
        'Nie używaj go, gdy liczy się dokładna liczba. Weź `NumberInput` albo `Stepper`.',
        'Nie zostawiaj go bez `accessibilityLabel`, bo sam nie ma tekstu.',
      ],
    },
  },
  Stepper: {
    en: {
      summary: 'A small count, changed one by one.',
      do: [
        'Set `min` and `max`: a button turns off at its end.',
        'Start with the most common number.',
      ],
      dont: [
        'Do not use it for numbers that take many presses. Take a `NumberInput`.',
        'Do not use it for a rating or a size with names. Take a `SegmentedControl`.',
      ],
    },
    pl: {
      summary: 'Mała liczba, zmieniana po jednym.',
      do: [
        'Ustaw `min` i `max`. Przycisk wyłączy się na swoim końcu.',
        'Zacznij od najczęstszej liczby.',
      ],
      dont: [
        'Nie używaj go do liczb, które wymagają wielu naciśnięć. Weź `NumberInput`.',
        'Nie używaj go do oceny ani rozmiarów z nazwami. Weź `SegmentedControl`.',
      ],
    },
  },
};

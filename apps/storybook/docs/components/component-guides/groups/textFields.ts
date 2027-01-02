import type { GuidesOf } from '../guideTypes';

export const TEXT_FIELDS_GUIDES: GuidesOf<'textFields'> = {
  Input: {
    en: {
      summary: 'One line of text with a label, a hint and an error.',
      do: [
        'Set `inputMode` and `autoComplete`, so the right keyboard and the saved data appear.',
        'Say in `error` how to fix the value, not only that it is wrong.',
      ],
      dont: [
        'Do not use the placeholder as the label: it disappears with the first letter.',
        'Do not take it for amounts. `NumberInput` reads numbers the way the locale writes them.',
      ],
    },
    pl: {
      summary: 'Jedna linia tekstu z etykietą, podpowiedzią i błędem.',
      do: [
        'Ustaw `inputMode` i `autoComplete`, aby pojawiła się właściwa klawiatura i zapisane dane.',
        'W `error` napisz, jak poprawić wartość, a nie tylko że jest błędna.',
      ],
      dont: [
        'Nie rób z placeholdera etykiety, bo znika z pierwszą literą.',
        'Nie używaj go do kwot. `NumberInput` czyta liczby tak, jak zapisuje je dany język.',
      ],
    },
  },
  TextArea: {
    en: {
      summary: 'Several lines of text for notes and comments.',
      do: [
        'Set `lines` to the length you expect, so the field shows how much to write.',
        'Say in `hint` when the text has a limit.',
      ],
      dont: [
        'Do not use it for one line. That is an `Input`.',
        'Do not show a long fixed text in it. Take `Text`.',
      ],
    },
    pl: {
      summary: 'Kilka linii tekstu na notatki i komentarze.',
      do: [
        'Ustaw `lines` na spodziewaną długość, aby pole podpowiadało, ile napisać.',
        'Napisz w `hint`, jeśli tekst ma limit.',
      ],
      dont: [
        'Nie używaj go do jednej linii. Od tego jest `Input`.',
        'Nie pokazuj w nim długiego stałego tekstu. Użyj `Text`.',
      ],
    },
  },
  NumberInput: {
    en: {
      summary: 'A number or an amount, written the way the locale writes it.',
      do: [
        'Keep the value as the text that `onChange` gives you: it is exact.',
        'Count money in the smallest unit with `decimalToMinorUnits`.',
      ],
      dont: [
        'Do not save while the value is `INVALID_NUMBER`.',
        'Do not use it for phone numbers, codes or years. Those are texts made of digits.',
      ],
    },
    pl: {
      summary: 'Liczba albo kwota, zapisana tak, jak robi to dany język.',
      do: [
        'Trzymaj wartość jako tekst z `onChange`, bo jest dokładna.',
        'Licz pieniądze w najmniejszej jednostce dzięki `decimalToMinorUnits`.',
      ],
      dont: [
        'Nie zapisuj, gdy wartość to `INVALID_NUMBER`.',
        'Nie używaj go do telefonów, kodów ani lat. To teksty złożone z cyfr.',
      ],
    },
  },
  PinInput: {
    en: {
      summary: 'A code of a fixed length in separate cells, with paste and autofill.',
      do: [
        'Send the code from `onComplete`, without a button.',
        'Set `purpose="pin"` for a PIN known by heart, so nothing is suggested or saved.',
      ],
      dont: [
        'Do not signal a wrong code by color alone. Add a `FieldError`.',
        'Do not write the digits into logs or accessibility labels.',
      ],
    },
    pl: {
      summary: 'Kod o stałej długości w osobnych polach, z wklejaniem i autouzupełnianiem.',
      do: [
        'Wysyłaj kod z `onComplete`, bez przycisku.',
        'Dla PIN-u znanego na pamięć ustaw `purpose="pin"`, aby nic nie było podpowiadane ani zapisywane.',
      ],
      dont: [
        'Nie pokazuj błędnego kodu samym kolorem. Dodaj `FieldError`.',
        'Nie wpisuj cyfr do logów ani etykiet dostępności.',
      ],
    },
  },
  SearchBar: {
    en: {
      summary: 'A search field that waits for a pause in typing.',
      do: [
        'Say in the placeholder what is searched: "Search payments".',
        'Show an `EmptyState` when nothing matches.',
      ],
      dont: [
        'Do not set `debounceMs` to 0 when each change sends a request.',
        'Do not use it as a plain form field. That is an `Input`.',
      ],
    },
    pl: {
      summary: 'Pole wyszukiwania, które czeka na przerwę w pisaniu.',
      do: [
        'Napisz w placeholderze, co jest przeszukiwane: „Szukaj płatności”.',
        'Pokaż `EmptyState`, gdy nic nie pasuje.',
      ],
      dont: [
        'Nie ustawiaj `debounceMs` na 0, jeśli każda zmiana wysyła zapytanie.',
        'Nie używaj go jako zwykłego pola formularza. Od tego jest `Input`.',
      ],
    },
  },
  Field: {
    en: {
      summary: 'A label, a hint and an error for a control that has none.',
      do: [
        'Spread `controlProps` on the control, so a screen reader hears the label and the error.',
        'Use it for a `Slider`, a `Stepper`, a `PinInput` or your own control.',
      ],
      dont: [
        'Do not wrap an `Input` or a `Select` in it: they have these parts built in.',
        'Do not put two controls into one field.',
      ],
    },
    pl: {
      summary: 'Etykieta, podpowiedź i błąd dla kontrolki, która ich nie ma.',
      do: [
        'Przekaż `controlProps` do kontrolki, aby czytnik ekranu usłyszał etykietę i błąd.',
        'Użyj go dla `Slider`, `Stepper`, `PinInput` albo własnej kontrolki.',
      ],
      dont: [
        'Nie owijaj nim `Input` ani `Select`, bo mają te części w środku.',
        'Nie wkładaj dwóch kontrolek do jednego pola.',
      ],
    },
  },
  FieldLabel: {
    en: {
      summary: 'The label above a form field.',
      do: [
        'Use it only when you build a field from parts.',
        'Connect it with the control through `nativeID` and `aria-labelledby`.',
      ],
      dont: [
        'Do not use it above a group of rows. That is a `SectionLabel`.',
        'Do not write the star yourself. `required` adds it.',
      ],
    },
    pl: {
      summary: 'Etykieta nad polem formularza.',
      do: [
        'Używaj jej tylko wtedy, gdy składasz pole z części.',
        'Połącz ją z kontrolką przez `nativeID` i `aria-labelledby`.',
      ],
      dont: [
        'Nie używaj jej nad grupą wierszy. Od tego jest `SectionLabel`.',
        'Nie dopisuj gwiazdki ręcznie. Dodaje ją `required`.',
      ],
    },
  },
  FieldHint: {
    en: {
      summary: 'Help text below a form field.',
      do: [
        'Prefer the `hint` prop of the field and take this part only for a field of your own.',
        'Say what the field expects before someone makes a mistake.',
      ],
      dont: [
        'Do not repeat the label in it.',
        'Do not put an error into it. That is a `FieldError`.',
      ],
    },
    pl: {
      summary: 'Tekst pomocy pod polem formularza.',
      do: [
        'Najpierw sięgnij po właściwość `hint` pola, a tę część zostaw dla własnych pól.',
        'Napisz, czego pole oczekuje, zanim ktoś się pomyli.',
      ],
      dont: [
        'Nie powtarzaj w niej etykiety.',
        'Nie wpisuj do niej błędu. Od tego jest `FieldError`.',
      ],
    },
  },
  FieldError: {
    en: {
      summary: 'The error message below a form field.',
      do: [
        'Say how to fix the value: "Enter at least 8 characters".',
        'Show it once the person has left the field or sent the form.',
      ],
      dont: [
        'Do not blame: "Invalid input" helps nobody.',
        'Do not use it for a problem of the whole form. That is a `Banner`.',
      ],
    },
    pl: {
      summary: 'Komunikat błędu pod polem formularza.',
      do: [
        'Napisz, jak poprawić wartość: „Wpisz co najmniej 8 znaków”.',
        'Pokaż go, gdy ktoś opuści pole albo wyśle formularz.',
      ],
      dont: [
        'Nie obwiniaj. „Błędne dane” nikomu nie pomaga.',
        'Nie używaj go do problemu całego formularza. Od tego jest `Banner`.',
      ],
    },
  },
};

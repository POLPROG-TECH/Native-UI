import type { GuidesOf } from '../guideTypes';

export const DISPLAY_GUIDES: GuidesOf<'display'> = {
  Avatar: {
    en: {
      summary: 'A person or a team as a picture or initials.',
      do: [
        'Pass `name` along with `source`, so there are initials when the picture fails.',
        'Keep one size within one list.',
      ],
      dont: [
        'Do not use it for a logo or a product: it cuts to a circle.',
        'Do not read the name twice. Next to a visible name the avatar is a decoration.',
      ],
    },
    pl: {
      summary: 'Osoba albo zespół jako zdjęcie lub inicjały.',
      do: [
        'Przekaż `name` razem z `source`, aby były inicjały, gdy zdjęcie się nie wczyta.',
        'W jednej liście trzymaj jeden rozmiar.',
      ],
      dont: [
        'Nie używaj go do logo ani produktu, bo przycina do koła.',
        'Nie czytaj nazwy dwa razy. Obok widocznej nazwy awatar jest ozdobą.',
      ],
    },
  },
  Badge: {
    en: {
      summary: 'A count, a dot or a short status.',
      do: [
        'Use `label` for a status of one or two words: "Paid".',
        'Cap a large count with `max`.',
      ],
      dont: [
        'Do not make it a button. That is a `Chip`.',
        'Do not show a dot without saying what is new in the accessibility label.',
      ],
    },
    pl: {
      summary: 'Liczba, kropka albo krótki stan.',
      do: [
        'Użyj `label` do stanu w jednym lub dwóch słowach: „Opłacone”.',
        'Dużą liczbę ogranicz przez `max`.',
      ],
      dont: [
        'Nie rób z niej przycisku. Od tego jest `Chip`.',
        'Nie pokazuj kropki bez opisu dostępności, który mówi, co jest nowe.',
      ],
    },
  },
  StatTile: {
    en: {
      summary: 'One number with its name.',
      do: [
        'Put the unit next to the number: "42 min".',
        'Compare in `caption`: "12% more than in May".',
      ],
      dont: [
        'Do not show more than four in a row.',
        'Do not color a number that is neither good nor bad.',
      ],
    },
    pl: {
      summary: 'Jedna liczba ze swoją nazwą.',
      do: [
        'Obok liczby podaj jednostkę: „42 min”.',
        'W `caption` podaj porównanie: „12% więcej niż w maju”.',
      ],
      dont: [
        'Nie pokazuj więcej niż czterech w rzędzie.',
        'Nie koloruj liczby, która nie jest ani dobra, ani zła.',
      ],
    },
  },
  Countdown: {
    en: {
      summary: 'The time left until a moment, ticking by itself.',
      do: [
        'Pass the moment as a fixed deadline, so it stays right after the app was asleep.',
        'Say in `expiredLabel` what the end means.',
      ],
      dont: [
        'Do not rush people with it where nothing really ends.',
        'Do not tick every second when minutes are enough. Raise `tickMs`.',
      ],
    },
    pl: {
      summary: 'Czas do danej chwili, który sam odlicza.',
      do: [
        'Podaj stały termin, aby czas zgadzał się po uśpieniu aplikacji.',
        'W `expiredLabel` napisz, co oznacza koniec.',
      ],
      dont: [
        'Nie poganiaj nim tam, gdzie nic się naprawdę nie kończy.',
        'Nie odliczaj co sekundę, gdy wystarczą minuty. Zwiększ `tickMs`.',
      ],
    },
  },
};

Pole na liczbę albo kwotę. Czyta i zapisuje liczby tak, jak robi to dany język, a zwraca je jako dokładny tekst dziesiętny.

### Zachowanie

- `value` to tekst dziesiętny, np. `"1234.5"`, `null` dla pustego pola albo `INVALID_NUMBER`, gdy tekst nie jest poprawną liczbą.
- `onChange` działa już podczas pisania, więc przycisk Zapisz nigdy nie użyje starej liczby.
- Tekst jest formatowany po wyjściu z pola. Dopóki pole ma fokus, cyfry nie są grupowane, więc usunięcie jednej niczego nie psuje.
- Tekst z czymkolwiek, co nie należy do liczby, jest błędem. „12 kg” to nie 12.
- Za dużo miejsc po przecinku to też błąd: nic nie jest zaokrąglane ani przycinane.

### Pieniądze

Trzymaj kwoty w najmniejszej jednostce waluty. `decimalToMinorUnits` i `minorUnitsToDecimal` przeliczają je dokładnie, a `formatDecimal` zapisuje je w danym języku.

### Dostępność

Komunikaty pochodzą z `labels.numberInvalid`, `numberTooSmall`, `numberTooLarge` i `numberTooPrecise`. Należą do nazwy pola i pojawiają się po wyjściu z niego.

### W gotowym ekranie

[Wydatki](?path=/story/product-examples-expenses--expenses) liczą dokładną sumę.

Menu akcji dla jednego elementu, otwierane jako arkusz od dołu (udostępnij, edytuj, usuń). Wybór akcji najpierw zamyka arkusz, a dopiero potem ją uruchamia.

### Dostępność

- Akcje tworzą `menu` złożone z `menuitem`. Wyłączona akcja jest ogłaszana jako wyłączona.
- Arkusz zamykają: naciśnięcie tła, przesunięcie uchwytu, systemowy przycisk Wstecz i przycisk anulowania.
- Akcja niszcząca ma kolor błędu, ale powinna też mówić, co robi („Usuń fakturę”).

### Motyw

Wysokość wiersza, odstępy, rozmiar ikony i warianty tekstu pochodzą z `components.actionSheet`. Sam arkusz korzysta z `components.bottomSheet`.

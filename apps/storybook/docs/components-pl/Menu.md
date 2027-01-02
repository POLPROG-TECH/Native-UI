Akcje na karcie obok przycisku, który ją otwiera. Wybór najpierw zamyka menu, a potem uruchamia akcję. Gdy na telefonie jest dużo akcji albo mają długie nazwy, użyj `ActionSheet`.

### Elementy

Element ma `id`, `label` i `onPress`, a może mieć `icon`, `hint`, niszczący `tone`, `disabled` i `selected`. Grupy tworzy `{ id, title, items }`: oddziela je linia.

### Menu kontekstowe

Z `openOn="longPress"` menu należy do tego, co się przytrzyma, na przykład do `Card`. W przeglądarce otwiera je prawy przycisk myszy, w miejscu wskaźnika. Takiego menu nie widać, więc pokaż te same akcje także w widocznym miejscu.

### Dostępność

- Wiersze to `menuitem` w `menu`. Wiersz z `selected` jest w przeglądarce `menuitemcheckbox`, a na telefonie mówi swój stan.
- Strzałki, Home, End i pierwsze litery nazwy przechodzą między wierszami, Enter i Spacja wybierają, Escape i Tab zamykają.
- Akcja niszcząca ma kolor błędu, ale powinna też mówić, co robi („Usuń fakturę”).

### Motyw

Wysokość wiersza, odstępy, rozmiar ikony, warianty tekstu i czasy pochodzą z `components.menu`. Sama karta korzysta z `components.popover`.

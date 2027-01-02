Lista, której wiersze same przechodzą na nowe miejsca, gdy zmienią się dane. Zmień tablicę, a lista zrobi resztę: nowy wiersz pojawia się, gdy inne robią mu miejsce, usunięty znika, gdy inne zamykają lukę, a nowa kolejność wsuwa się na miejsce.

### Kiedy używać

- Koszyki, zadania, filtry, przesyłanie plików: krótkie listy, które zmieniają się na oczach użytkownika.
- Razem z `SwipeableRow`, gdy wiersz usuwa się przesunięciem.

### Kiedy nie używać

Lista rysuje każdy wiersz. Przy setkach wierszy weź `FlatList`. Sama się nie przewija, więc umieść ją w `ScrollView`.

### Zachowanie

- `keyExtractor` odróżnia wiersze, więc klucz musi być stały, dopóki wiersz istnieje. Indeks nie jest kluczem.
- Zmiana w trakcie ruchu prowadzi wiersze dalej z miejsca, w którym są, a wiersz, który wraca w trakcie znikania, zawraca.
- Pierwsze wiersze są na miejscu od razu. Przy ograniczonym ruchu dotyczy to każdej zmiany.

### Motyw

Odstęp, rozmiary i czasy pochodzą z `components.animatedList`, a sprężystość z `motion.bounce.slide`.

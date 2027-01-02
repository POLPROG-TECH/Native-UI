Lista, której wiersze użytkownik sam ustawia w kolejności: ulubione, konta, kroki planu.

### Uchwyt

`renderItem` dostaje `handle` do umieszczenia w wierszu, na przykład jako `trailing` w `ListItem`. Palec przeciąga wiersz za uchwyt, więc reszta wiersza nadal przewija stronę i reaguje na naciśnięcie.

### Kolejność

`onReorder` działa raz, gdy wiersz zostanie puszczony w nowym miejscu, i dostaje całą nową kolejność. Zachowaj ją jako `data`. Jeśli tego nie zrobisz, wiersz wróci.

### Dostępność

- Strzałki przesuwają wiersz, którego uchwyt ma fokus.
- Czytnik ekranu znajduje przycisk o nazwie wiersza (`itemLabel`) z akcjami „Przesuń w górę” i „Przesuń w dół” i mówi, gdzie wiersz trafił.

### Ograniczenia

Lista rysuje każdy wiersz i nie przewija się sama podczas przeciągania. Używaj jej do list, które mieszczą się na jednym lub dwóch ekranach.

### Motyw

Rozmiary i czasy pochodzą z `components.animatedList`, a sprężystość z `motion.bounce.slide`.

Pole do wyboru kilku opcji w arkuszu od dołu. Do jednej wartości służy `Select`. Oba mają ten sam arkusz, wyszukiwanie i stany wczytywania.

### Zachowanie

- `commitOn="confirm"` (domyślnie): zmiany zostają w arkuszu, aż użytkownik naciśnie OK, co raz wywoła `onChange`. Anuluj, tło i przycisk Wstecz je odrzucają.
- `commitOn="change"`: każde naciśnięcie od razu wywołuje `onChange`, a arkusz ma tylko przycisk Gotowe.
- `searchable` filtruje `options` na urządzeniu, bez względu na wielkość liter i znaki diakrytyczne. `onSearch` oddaje zapytanie Twojej aplikacji.
- Wybór pozostaje, gdy filtr go ukryje. Podaj `selectedOptions`, jeśli wybranych opcji może nie być w bieżących wynikach.
- `maxSelected` wyłącza pozostałe wiersze i mówi dlaczego.

### Dostępność

Wiersze są polami wyboru. Po każdej zmianie ogłaszana jest liczba wybranych opcji, a długa lista otwiera się na pierwszej z nich.

### W gotowym ekranie

[Profil](?path=/story/product-examples-profile--profile) szuka umiejętności na udawanym serwerze.

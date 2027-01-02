Ekran na czas, gdy nie ma czego pokazać: pusta lista, błąd albo początek pracy z aplikacją.

### Budowa

- Opcjonalna ikona: funkcja `({ color, size }) => <SystemIcon ... />` (najlepsza, dostaje `textSecondary` i rozmiar zależny od wielkości), gotowy element albo emoji (dla zgodności)
- Wymagany tytuł
- Opcjonalny opis
- Opcjonalna akcja (dowolny element, zwykle Button)

### Kiedy używać

- Pusta lista, w której nic jeszcze nie ma
- Brak wyników wyszukiwania
- Błąd wczytywania
- Ekran po usunięciu ostatniego elementu

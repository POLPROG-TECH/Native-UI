Wybór jednej wartości, bez zależności natywnych. Typ wartości `<T>` podajesz sam.

### Możliwości

- Opcje otwierają się w `BottomSheet`: zamyka go przesunięcie za uchwyt lub nagłówek i gest wyjścia VoiceOver, a arkusz omija klawiaturę i trzyma się bezpiecznego obszaru
- Arkusz ma najwyżej `bottomSheet.maxWidth` (640) i stoi na środku na tablecie i w przeglądarce
- Opcjonalne ikony opcji: funkcja `IconSlot` `({ color, size }) => node`, gotowy element albo emoji
- Cienkie linie między opcjami i ptaszek przy wybranej
- Przycisk Anuluj na całą szerokość, który zamyka arkusz bez wywołania `onChange`
- Wyszukiwanie na urządzeniu (`searchable`) albo w Twojej aplikacji (`onSearch` ze `status`, `onRetry` i `onEndReached`)
- Długa lista otwiera się na wybranej opcji i rysuje tylko widoczne wiersze
- Obwódka fokusu z klawiatury na polu i na opcjach
- Stany błędu i pola wymaganego takie jak w Input

### Użyte tokeny

- `theme.components.select` dla pola i wierszy
- `theme.components.bottomSheet` dla arkusza, uchwytu, odstępów i szerokości

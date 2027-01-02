Liczba z zakresu, wybierana przez przesuwanie gałki. Naciśnięcie paska przenosi wartość w to miejsce. Przesunięcie w pionie, które zaczyna się na suwaku, przewija stronę i nie zmienia wartości.

### Dostępność

- Zgłasza się jako `adjustable` (w przeglądarce `slider`) z zakresem, wartością i tekstem z `formatValue`.
- Czytnik ekranu zmienia wartość gestami zwiększania i zmniejszania. Jeden gest to jeden `step`, a dla suwaka ciągłego 10% zakresu.
- `accessibilityLabel` jest wymagane: suwak nie ma własnego widocznego tekstu.
- W przeglądarce przyjmuje fokus z klawiatury: strzałki zmieniają o jeden krok, Home i End przenoszą na krańce.

### Motyw

Wysokość paska, rozmiar gałki i kolory pochodzą z `components.slider`. Zmienisz je w `NativeUIProvider`.

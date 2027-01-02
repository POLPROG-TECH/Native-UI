Mała liczba z przyciskami minus i plus, do wartości zmienianych o kilka kroków (goście, sztuki).

### Dostępność

- Przyciski mają nazwy z `labels.decrease` / `labels.increase` i wyłączają się na granicy zakresu.
- Wartość jest ogłaszana po każdej zmianie razem z nazwą z `accessibilityLabel` („Goście: 3”).

### Motyw

Rozmiar przycisku, zaokrąglenie, szerokość wartości i wariant tekstu pochodzą z `components.stepper`. Zmienisz je w `NativeUIProvider`.

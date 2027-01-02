Komunikat w układzie ekranu, który zostaje, dopóki aplikacja go nie usunie: stan, ostrzeżenie albo błąd dotyczący tego ekranu. Do informacji, która ma sama zniknąć, służy `Toast`.

### Dostępność

- Tytuł i treść to jeden element z rolą `alert`, ogłaszany w chwili pojawienia się.
- Akcja i przycisk zamknięcia mają osobny fokus. Nazwę przycisku zamknięcia podaje `labels.dismiss`.
- Wariantu nie oznacza sam kolor: każdy ma własną ikonę.

### Motyw

Odstępy, zaokrąglenie, grubość akcentu, rozmiary ikon i warianty tekstu pochodzą z `components.banner`. Zmienisz je w `NativeUIProvider`.

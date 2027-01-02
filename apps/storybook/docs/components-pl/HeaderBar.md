Pasek u góry ekranu: tytuł, przycisk powrotu i miejsce na jedną akcję po drugiej stronie. Wymiary tytułu są takie jak w `NavigationStack` na iOS (17/22, półgruby).

### Układ

- Przycisk powrotu pojawia się tylko z `onBack`. Pomiń go na głównych ekranach.
- `right` przyjmuje dowolny element, zwykle `IconButton`. Wyśrodkowany tytuł zostaje na środku także bez niego.
- `renderTitle` rysuje logo zamiast tekstu. `title` pozostaje wtedy nazwą dla TalkBacka i przeglądarek.

### Dostępność

- Tytuł jest nagłówkiem, więc czytnik ekranu może do niego przejść.
- Przycisk powrotu ma nazwę z `labels.goBack`. `backAccessibilityLabel` może powiedzieć, dokąd prowadzi.

### Motyw

Rozmiar przycisku, odstępy, wyrównanie tytułu i warianty tekstu pochodzą z `components.headerBar`.

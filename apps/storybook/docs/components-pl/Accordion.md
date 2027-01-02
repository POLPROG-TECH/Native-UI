Jedna zwijana sekcja: przycisk w nagłówku pokazuje albo ukrywa treść. Kilka takich sekcji pod sobą tworzy akordeon.

### Dostępność

- Nagłówek to `button`, który zgłasza stan `expanded` / `collapsed`. Podtytuł jest czytany jako jego podpowiedź.
- Zwinięta treść nie jest montowana, więc czytnik ekranu nigdy nie trafia na ukryty tekst.

### Motyw

Wysokość nagłówka, odstępy, rozmiar strzałki i warianty tekstu pochodzą z `components.accordion`. Zmienisz je w `NativeUIProvider`.

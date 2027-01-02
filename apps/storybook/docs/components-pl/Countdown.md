Tekst, który sam odlicza czas do podanej chwili. Zatrzymuje zegar po odmontowaniu i po zmianie celu.

### Formaty

| Format | Przykład                | Zastosowanie               |
| ------ | ----------------------- | -------------------------- |
| `auto` | `2h 15m` albo `15m 00s` | Domyślny, godziny od 1h    |
| `hm`   | `2h 15m`                | Wyzwania dnia (zawsze ≥1h) |
| `hms`  | `2h 15m 04s`            | Dokładne odliczanie        |
| `ms`   | `15m 04s`               | Krótkie odliczanie (< 1h)  |

### Koszt odświeżania

Domyślnie `tickMs = 1000`. Dla mało ważnych miejsc (znacznik w menu, karta z liczbą) podaj `30_000`, czyli pół minuty, aby rzadziej rysować ekran.

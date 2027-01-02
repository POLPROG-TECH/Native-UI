Jedna linia tekstu, która sama się przewija, gdy nie mieści się w miejscu. Gdy się mieści albo włączono `theme.reduceAnimations`, jest zwykłym, uciętym `Text`.

### Kiedy używać

- Długie tytuły na kartach o stałej szerokości (lista zdarzeń, etykiety, nagłówki list).
- Miejsca, w których ucięcie (`…`) ukrywa coś potrzebnego.

### Zachowanie

- Mierzy prawdziwą szerokość tekstu na ukrytej warstwie.
- Przewija tylko wtedy, gdy `intrinsicWidth > containerWidth` (z tolerancją `overflowTolerance`).
- Między przejściami czeka `pauseDuration` ms, a prędkość to `speed` px/s.

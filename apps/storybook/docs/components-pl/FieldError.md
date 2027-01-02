Komunikat błędu pod polem formularza. `Input`, `TextArea`, `Select` i pozostałe pola pokazują go same z propa `error`, a dla innych kontrolek robi to `Field`. Osobno użyj go tylko wtedy, gdy składasz pole z części.

### Dostępność

- Ma rolę `alert` i uprzejme ogłaszanie, więc czytnik ekranu przeczyta błąd, gdy się pojawi, i nie przerwie tego, co mówi.
- Powiedz, jak naprawić błąd, a nie tylko że jest. Kolor nigdy nie jest jedynym znakiem.

### Motyw

Kolor to `colors.errorText`, a odstęp i przesunięcie przy wejściu pochodzą z `components.fieldError`.

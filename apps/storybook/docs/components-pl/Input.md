Pole tekstowe z etykietą, stanem błędu i wsparciem czytników ekranu. Przyjmuje wszystkie `TextInputProps`.

### Stany

- **Zwykły**: neutralna obwódka
- **Z fokusem**: obwódka w kolorze głównym
- **Błąd**: obwódka w kolorze błędu i komunikat pod spodem
- **Wyłączony**: mniejsza widoczność, bez edycji

### Dostępność

- Komunikat błędu ma `accessibilityLiveRegion="polite"`, więc czytnik ekranu go ogłasza
- Wymagane pole ma `*` przy etykiecie
- Działają wszystkie propsy dostępności z TextInput

### Użyte tokeny

- Zaokrąglenie: `borderRadius.lg` (18px)
- Odstępy: 10px w pionie, `spacing.md` (16px) w poziomie
- Tekst: `body`
- Tekst błędu: `caption` w kolorze `colors.errorText`

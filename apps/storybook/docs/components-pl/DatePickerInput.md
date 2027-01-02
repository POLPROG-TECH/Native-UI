Pole daty i godziny, które otwiera systemowe okno wyboru na iOS i Androidzie.
Gdy `@react-native-community/datetimepicker` nie jest zainstalowane, pokazuje samą wartość, bez możliwości zmiany.

### Tryby

- **date** (domyślny): data → wartość `YYYY-MM-DD`
- **time**: godzina → wartość `HH:MM`
- **datetime**: najpierw data, potem godzina → wartość `YYYY-MM-DDTHH:MM`

### Możliwości

- Otwieranie i zamykanie z zewnątrz: `isOpen` / `onOpen` / `onClose`
- Czyszczenie wartości: `clearable` / `onClear`
- Stan wyłączony z mniejszą widocznością
- Tekst zastępczy, gdy nie ma wartości
- Najwcześniejsza i najpóźniejsza data
- Stan błędu z komunikatem
- Własna ikona

### Dostępność

- Pole jest przyciskiem i zgłasza stan wyłączony
- Komunikat błędu jest pod polem
- Wymagane pole ma `*` przy etykiecie

### Użyte tokeny

- Zaokrąglenie: `borderRadius.md`
- Widoczność stanu wyłączonego: `opacity.disabled` (0.5)
- Kolor tekstu zastępczego: `colors.textTertiary`
- Obwódka błędu: `colors.error`

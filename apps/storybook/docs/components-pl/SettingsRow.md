Gotowy wiersz ustawień: `ListItem` z ikoną w kwadracie. Pozwala szybko zbudować ekran ustawień w stylu iOS.

### Budowa

- Ikona w zaokrąglonym kwadracie: funkcja `({ color, size }) => <SystemIcon ... />` (najlepsza) rysuje `onPrimary` na pełnym kwadracie `primary`. Emoji (dla zgodności) biorą odcień z mapy kolorów emoji
- Tytuł i opcjonalny podtytuł
- Opcjonalna wartość, wyrównana do końca
- Opcjonalny element na końcu albo strzałka, która pojawia się sama

### Powiązane

- `SettingsSwitchRow`: wersja z przełącznikiem, oparta na `ListSwitchItem`
- `ListItem`: prostszy element, z którego ten powstał

Pole do włączenia jednej opcji, z opcjonalną etykietą. Zaznaczone pokazuje ptaszek.

### Dostępność

- `accessibilityRole="checkbox"`
- `accessibilityState.checked` i `accessibilityState.disabled`
- Etykieta jest też wartością `accessibilityLabel`
- Fokus z klawiatury (Tab w przeglądarce, pad kierunkowy, klawiatura sprzętowa) rysuje obwódkę z `components.focusRing`, a fokus od wskaźnika nie. Tak samo działają Radio, SegmentedControl, BottomTabBar, DatePickerInput, DateRangePickerInput i przycisk czyszczenia w SearchBar

### Rozmiary

- `sm`: 18px, zwarte listy i tabele
- `md`: 20px, formularze i ustawienia (domyślny)

### Użyte tokeny

- Zaznaczone: tło `colors.primary`
- Niezaznaczone: obwódka `colors.controlBorder`
- Zaokrąglenie: `components.checkbox`, 4px (`sm`) albo 5px (`md`)

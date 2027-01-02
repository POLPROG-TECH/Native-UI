Powierzchnia z cieniem i zaokrąglonymi rogami, którą można też nacisnąć.

### Zachowanie

- Domyślnie jest statyczna i nie reaguje na naciśnięcie
- Staje się klikalna, gdy podasz `onPress` albo `onLongPress`
- Po naciśnięciu zmniejsza się do 0.98 i daje wibrację

### Użyte tokeny

- Tło: `colors.surface`
- Zaokrąglenie: `borderRadius.lg` (18px), a dla `compact` `borderRadius.md` (14px)
- Cień: `elevation.sm`
- Odstęp w środku (z `padded`): `components.card`, czyli 16 (`compact`), 24 (`regular`, domyślnie) albo 32 (`spacious`)

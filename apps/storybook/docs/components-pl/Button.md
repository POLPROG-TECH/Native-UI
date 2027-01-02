Podstawowy przycisk do uruchamiania akcji. Ma 5 wariantów, 3 rozmiary, stan ładowania i opcjonalną ikonę na początku.

### Warianty

| Wariant     | Zastosowanie                              |
| ----------- | ----------------------------------------- |
| `primary`   | Główna akcja (Wyślij, Zapisz, Dalej)      |
| `secondary` | Akcja pomocnicza, mniej wyróżniona        |
| `outline`   | Przycisk z obwódką dla akcji pomocniczych |
| `ghost`     | Najmniejsze wyróżnienie (Anuluj, Zamknij) |
| `danger`    | Akcja niszcząca (Usuń)                    |

### Dostępność

- `accessibilityRole="button"` ustawia się samo
- `accessibilityState.disabled` jest ustawione, gdy przycisk jest wyłączony albo ładuje
- Bez `accessibilityLabel` nazwą jest `title`
- Naciśnięcie daje wibrację (gdy jest skonfigurowana)

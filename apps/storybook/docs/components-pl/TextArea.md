Pole na dłuższy tekst w kilku liniach. Przyjmuje `TextInputProps`, a `multiline` jest zawsze włączone.

### Propsy

- `lines`: na ile linii jest miejsce (domyślnie 4). Z dłuższym tekstem pole rośnie, a w przeglądarce się przewija
- `label`: etykieta nad polem
- `error`: komunikat błędu pod polem
- `required`: dodaje * do etykiety

### Kiedy używać

- Notatki, opisy, komentarze
- Każdy swobodny tekst dłuższy niż jedna linia

### Kiedy nie używać

- Jedna linia → użyj `Input`
- Tekst z formatowaniem → nie jest obsługiwany

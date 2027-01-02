Łapie błędy rzucone podczas rysowania tego, co ma w środku, i pokazuje ekran zastępczy z przyciskiem ponowienia. Funkcja `withErrorBoundary` odizoluje jedną część aplikacji.

### Propsy

- `onError(error, info)`: przekaż błąd do Sentry, Crashlytics albo własnego narzędzia. Biblioteka żadnego nie narzuca.
- `fallback`: gotowy ekran zastępczy. Gdy jest podany, ma pierwszeństwo.
- `renderFallback(error, reset, info)`: funkcja, gdy potrzebujesz pełnej kontroli.
- `resetKeys`: zmiana dowolnej wartości w tablicy rysuje zawartość od nowa (tak samo jak w `react-error-boundary`).

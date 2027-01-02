Dolny pasek nawigacji dla głównych części aplikacji, zwykle od trzech do pięciu zakładek.

### Zasady układu

- Tło to `colors.surface` (nie `background`), więc pasek leży wyraźnie nad ekranem
- U góry cienka linia (`colors.border`)
- Podpis aktywnej zakładki ma `colors.primaryText`, pozostałych `colors.textTertiary`
- Funkcja ikony dostaje `color`: `colors.primaryText` (aktywna) albo `colors.textSecondary` (pozostałe), a także `size` i `focused`
- Aktywna ikona leży na pigułce w stylu Material 3 (`colors.primaryLight`), bo sam kolor małego podpisu to słaby znak, a emoji nie da się zabarwić. Pigułka rośnie i pojawia się w czasie `indicatorDurationMs`, chyba że włączono `reduceAnimations`
- Ikona 22px, podpis 10px o średniej grubości, pole dotyku co najmniej 44px
- Odstępy w pionie: 4 u góry, 4 (iOS) / 8 (Android) u dołu **oraz** bezpieczny margines urządzenia

### Tokeny (`components.bottomTabBar`)

- `indicator`: `'pill'` (domyślnie) albo `'none'`, gdy ma zostać sam podpis
- `indicatorWidth`, `indicatorHeight`, `indicatorRadius` (domyślnie `borderRadius.full`)
- `indicatorColor`: `undefined` oznacza `colors.primaryLight`. Na własnym kolorze `primaryText` musi pozostać czytelny
- `indicatorDurationMs`: czas zmiany szerokości i przezroczystości

### Dostępność

- Pasek to `tablist`, a każda zakładka to `Pressable` z `accessibilityRole="tab"`. Bez `accessibilityLabel` jej nazwą jest `label`
- Wybrana zakładka zgłasza `accessibilityState={{ selected: true }}`
- Fokus z klawiatury (Tab w przeglądarce, pad kierunkowy, klawiatura sprzętowa) rysuje obwódkę z motywu, a fokus od wskaźnika nie

Panel wysuwany od dołu ekranu. Dobry na menu, filtry i akcje związane z tym, co właśnie widać.

### Możliwości

- Wysuwa się od dołu
- Naciśnięcie tła go zamyka (można to wyłączyć)
- Zamyka go też przesunięcie w dół za uchwyt albo nagłówek
- Na telefonie zajmuje całą szerokość, a na tablecie i w przeglądarce najwyżej `bottomSheet.maxWidth` (640), na środku
- Płynny ruch zapewnia react-native-reanimated
- `BottomSheet.Header` daje arkuszowi nazwę dla czytników ekranu w przeglądarce. Bez niego podaj `accessibilityLabel`

### Wysokości

`snapPoints={['45%', '90%']}` pozwala arkuszowi zatrzymać się na kilku wysokościach, podanych od najniższej. Przeciągnięcie albo szybki ruch przenosi go na następną, a poniżej najniższej arkusz się zamyka. W środku użyj `BottomSheet.ScrollView`: na najwyższej wysokości przewija się treść, a gdy wróci na początek, ten sam palec przesuwa arkusz. Naciśnięcie uchwytu albo Enter przenosi na następną wysokość.

### Kiedy używać

- Panele filtrów
- Menu akcji
- Krótkie formularze
- Opcje dla tego, co jest na ekranie

### Kiedy nie używać

- Pytanie o potwierdzenie → użyj `Modal`
- Formularz na cały ekran → użyj nawigacji

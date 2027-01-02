Etykieta wielkimi literami nad polem formularza. `Input`, `TextArea`, `Select` i pozostałe pola pokazują ją same z propa `label`, a dla innych kontrolek robi to `Field`. Osobno użyj jej tylko wtedy, gdy składasz pole z części.

### Dostępność

- Z `required` pokazuje `*`, a czytniki ekranu słyszą słowo z `labels.required` zamiast gwiazdki.
- To zwykły tekst, więc sam nie nazywa kontrolki. Podaj `nativeID` i wskaż go przez `aria-labelledby` albo podaj kontrolce `accessibilityLabel`.

### Motyw

Kolor to `colors.textSecondary`, a odstęp i rozstrzelenie liter pochodzą z `components.fieldLabel`.

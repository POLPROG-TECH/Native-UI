Etykieta, podpowiedź i błąd dla kontrolki, która ich nie ma: `Slider`, `Stepper`, `PinInput`, `SegmentedControl` albo Twojej własnej. `Input`, `Select` i pozostałe pola mają te części w sobie, razem z `hint`.

### Dostępność

- Przekaż `controlProps` do kontrolki. Niosą nazwę (etykieta, „wymagane” i błąd) oraz podpowiedź.
- Na iOS i Androidzie podpowiedź jest czytana jako wskazówka. W przeglądarce kontrolka wskazuje ją przez `aria-describedby`.
- Identyfikatory nie zmieniają się, dopóki pole jest na ekranie. Dostajesz je jako drugi argument.

### W gotowym ekranie

[Ustawienia](?path=/story/product-examples-settings--settings) opisują nim swoje przełączniki segmentowe.

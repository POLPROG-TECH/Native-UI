Krótka podpowiedź przy elemencie. Pojawia się po najechaniu i po fokusie z klawiatury, a na ekranie dotykowym po przytrzymaniu.

### Dostępność

- Dymek jest pomocą wizualną. Element nadal potrzebuje własnego `accessibilityLabel`, a nic ważnego nie może być tylko w podpowiedzi.
- Dymek nie przyjmuje dotyku, więc nie zasłoni elementu, który opisuje.

### Położenie

`placement` to tylko życzenie. Dymek przechodzi na drugą stronę, gdy brakuje miejsca, i przesuwa się na boki, aby nie wyjść poza okno (`components.tooltip.edgeInset`).

### Motyw

Odstępy, zaokrąglenie, odległość, największa szerokość i czasy pochodzą z `components.tooltip`. Zmienisz je w `NativeUIProvider`.

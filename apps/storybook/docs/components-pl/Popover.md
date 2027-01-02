Dowolna treść na karcie obok przycisku, który ją otwiera: filtry, krótki formularz, wyjaśnienie. Do listy akcji służy `Menu`, a do jednej linijki podpowiedzi `Tooltip`.

### Przycisk

`trigger` dostaje propsy dla przycisku: `onPress`, `aria-expanded` i `aria-haspopup`. Przekaż je do `Button`, `IconButton` albo `Pressable`. Karta otwiera się sama, a z `visible` i `onVisibleChange` sterujesz nią z zewnątrz.

### Położenie

`placement` to tylko życzenie. Karta przechodzi na drugą stronę, gdy jest tam więcej miejsca, przesuwa się na boki, aby zostać w oknie i w bezpiecznym obszarze, a zbyt wysoką treść przewija. `align` idzie za kierunkiem czytania.

### Dostępność

- Zamykają ją: naciśnięcie obok, systemowy przycisk Wstecz, Escape i gest wyjścia VoiceOver.
- W przeglądarce fokus wchodzi do karty, a potem wraca na przycisk. Karta to `dialog` o nazwie przycisku. Lepszą nazwę poda `accessibilityLabel`.
- Przy ograniczonym ruchu karta pojawia się od razu.

### Motyw

Zaokrąglenie, odstęp, linia, cień, strzałka i czasy pochodzą z `components.popover`. Ustaw tam `backdropColor`, aby przyciemnić ekran pod spodem.

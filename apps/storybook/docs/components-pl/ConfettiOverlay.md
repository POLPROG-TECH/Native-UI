Wybuch konfetti nad ekranem, który niczego nie blokuje. Uruchamia go zmiana propa `visible` z `false` na `true`. Po czasie `duration` znika sam i wywołuje `onComplete`.

### Zachowanie

- Szanuje `theme.reduceAnimations`: przy ograniczonym ruchu konfetti się nie pojawia. Prop `forceAnimation` to zmienia, używaj go oszczędnie.
- Ma `pointerEvents: none`, więc nigdy nie przechwytuje dotyku.
- Kolory zmienisz przez `colors`. Kawałki biorą je po kolei.

### Kiedy używać

- Osiągnięty cel, seria dni, wysłana ankieta, włączona subskrypcja.
- Rzadko. Konfetti jest nagrodą, a nie ozdobą.

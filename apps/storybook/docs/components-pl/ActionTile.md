Mały klikalny kafelek z ikoną na kolorowym tle i podpisem pod spodem.

Powstał do siatek szybkich akcji na pulpitach i ekranach startowych. Ułóż kilka w `HStack`, każdy z `flex: 1`. Naciśnięcie jest zabezpieczone przed podwójnym wywołaniem i daje lekką wibrację, tak jak w innych komponentach.

### Odcienie

Prop `tone` zmienia tło pod ikoną:

| Odcień    | Kolor tła                 |
| --------- | ------------------------- |
| `primary` | `primaryLight` (domyślny) |
| `success` | `successLight`            |
| `warning` | `warningLight`            |
| `error`   | `errorLight`              |
| `neutral` | `surfaceSecondary`        |

### Ikony

Najlepiej podać funkcję: `icon={({ color, size }) => <SystemIcon name="plus" color={color} size={size} />}`. Dostaje kolor odcienia (`primaryText`, `successText`, ...) i rozmiar `theme.iconSize.lg`. Gotowe elementy i emoji nadal działają, dla zgodności ze starszym kodem.

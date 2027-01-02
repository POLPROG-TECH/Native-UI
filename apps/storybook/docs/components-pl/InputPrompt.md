Pytanie o jedną wartość. Na iOS używa systemowego `Alert.prompt`, a na Androidzie i w przeglądarce własnego `Modal` z polem `TextInput`.

> **W Storybooku:** w przeglądarce zawsze zobaczysz własne okno z Androida. Na urządzeniu z iOS pojawi się okno systemowe.

### Możliwości

- Systemowe okno na iOS przez `Alert.prompt`
- Własne okno na Androidzie i w przeglądarce
- Rodzaj klawiatury do wyboru (default, decimal-pad, numeric)
- Własne napisy na przyciskach

### Kiedy używać

- Jedna szybka wartość (zmiana nazwy, kwota, notatka)
- Gdy cały ekran z formularzem byłby przesadą

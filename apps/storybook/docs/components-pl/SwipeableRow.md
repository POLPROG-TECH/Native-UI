Wiersz z akcjami pod spodem, które odsłania przesunięcie: archiwizuj wiadomość, usuń płatność, oznacz jako przeczytane.

### Przesunięcie

- `leadingActions` leżą po stronie, od której zaczyna się czytanie, a `trailingActions` po drugiej.
- Wiersz idzie za palcem, a krótki szybki ruch wystarcza, aby go otworzyć.
- Długie przesunięcie wypełnia wiersz skrajną akcją i ją uruchamia. Ustaw `fullSwipe={false}`, gdy akcji nie da się cofnąć.
- Otwarcie wiersza zamyka ten, który był otwarty wcześniej.

### Dostępność

Przesunięcia nie widać i nie każdy może je wykonać, dlatego akcje są cały czas przyciskami dla czytników ekranu, a wiersz otwiera się, gdy dojdzie do nich klawiatura. Najważniejsze z nich pokaż też w szczegółach elementu.

### Listy

Umieść wiersze w `AnimatedList`, a pozostałe zamkną lukę po usuniętym. `ListItem` w środku powinien mieć `omitSpacing`.

### Motyw

Szerokości, progi i czasy pochodzą z `components.swipeableRow`, a sprężystość z `motion.bounce.slide`.

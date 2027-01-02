Kod cyfrowy o stałej długości (kod jednorazowy albo PIN) w osobnych okienkach. Nad okienkami leży jedno przezroczyste pole tekstowe, więc wklejanie, kod z SMS-a i klawiatura sprzętowa działają jak w zwykłym polu.

### Dostępność

- Czytnik ekranu widzi jedno pole o nazwie z `accessibilityLabel` (wymagane). Okienka są ozdobą.
- Postęp jest mówiony jako wartość („Wpisano 3 z 6 cyfr”, z `labels.pinProgress`).
- `invalid` zmienia tylko kolor obwódki: dodaj widoczny tekst błędu, np. `FieldError`.

### Autouzupełnianie

Domyślnie system podpowiada kod z SMS-a. Dla PIN-u znanego na pamięć ustaw `purpose="pin"`: nic nie jest podpowiadane, wypełniane ani zapisywane. `secure` tylko ukrywa cyfry i działa z oboma.

### Motyw

Rozmiar okienka, zaokrąglenie, odstęp i domyślna długość pochodzą z `components.pinInput`. Zmienisz je w `NativeUIProvider`.

### W gotowym ekranie

[Weryfikacja](?path=/story/product-examples-verification--verification) obsługuje zły kod, poprawkę i nowy kod.

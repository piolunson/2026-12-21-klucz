# Klucz

Generator haseł, które da się zapamiętać. Losuje frazę z 1024 polskich słów (bez ogonków, żeby wpisać je na każdej klawiaturze) albo klasyczne hasło ze znaków.

Wszystko liczy przeglądarka. Hasło nie jest wysyłane ani zapisywane. W `localStorage` zostają tylko ustawienia: liczba słów, separator, zestawy znaków.

## Jak działa

1. Zostaw tryb **Frazy** albo przełącz na **Znaki**.
2. Ustaw długość. Dla poczty i banku wybierz 8 słów.
3. Kliknij słowo w frazie, jeśli chcesz wymienić tylko to jedno.
4. Skopiuj hasło i wklej je w menedżerze haseł albo w formularzu.
5. Wyczyść kartę, gdy skończysz.

Siła jest podawana w bitach. Osobno widać szacunek dla zwykłego logowania (10 prób na sekundę) i dla ataku na szybki skrót hasła (bilion prób na sekundę). Lista słów jest jawna — chroni kombinacja, nie tajny słownik.

Każde słowo dokłada 10 bitów. Wielka litera wymuszona ustawieniem nie zwiększa siły. Losowa wielkość, cyfra i znak specjalny dokładają tylko tyle losowości, ile naprawdę wnoszą.

## API

Brak. Aplikacja nie łączy się z siecią. Po otwarciu działa offline.

## Wersja live

https://piolunson.github.io/2026-12-21-klucz/

## Licencja

MIT

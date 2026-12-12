# letsgocode.pl

Strona studia letsgocode.pl: Next.js (App Router), React, TypeScript, Tailwind CSS. Kierunek wizualny opisuje [DESIGN.md](DESIGN.md).

## Uruchomienie

Wymaga Node.js 22.18 lub nowszego.

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # build produkcyjny
npm start          # serwer po buildzie
npm run lint
npm run typecheck
npm test           # testy walidacji formularza (lib/contact.test.ts)
```

## Formularz kontaktowy

Formularz wysyła dane do `POST /api/kontakt`, które sprawdza je ponownie na serwerze (z polem-pułapką na boty `strona`) i wysyła wiadomość przez [Resend](https://resend.com).

**Formularz NIE działa, dopóki nie ustawi się zmiennych środowiskowych** (wzór w `.env.example`):

| Zmienna | Opis |
|---|---|
| `RESEND_API_KEY` | klucz API z konta Resend |
| `CONTACT_FROM` | nadawca na domenie zweryfikowanej w Resend, np. `formularz@letsgocode.pl` |
| `CONTACT_TO` | odbiorca; domyślnie `code@letsgocode.pl` |

Bez nich endpoint zwraca błąd 503 z komunikatem, że formularz chwilowo nie działa, a strona pokazuje adres e-mail. Sukces pojawia się tylko wtedy, gdy Resend potwierdzi wysyłkę.

## Hosting

`/api/kontakt` potrzebuje serwera Node.js (np. Vercel, Netlify, VPS z `npm start`). Hosting statyczny, taki jak GitHub Pages albo zwykły hosting plików na home.pl, nie uruchomi formularza. Wcześniejszy workflow publikujący na GitHub Pages został usunięty.

## Do uzupełnienia przed publikacją

W `app/polityka-prywatnosci/page.tsx`:

- `[NAZWA FIRMY / IMIĘ I NAZWISKO]`, `[ADRES]`
- `[DOSTAWCA HOSTINGU]`
- `[PODSTAWA PRZEKAZANIA ...]` dla Resend (USA)
- `[OKRES PRZECHOWYWANIA]`

Ikona `app/icon.svg` to tymczasowy znak tekstowy, do zamiany na prawdziwe logo.

import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description: "Jak letsgocode.pl przetwarza dane wysłane przez formularz kontaktowy i e-mail.",
  alternates: { canonical: "/polityka-prywatnosci" },
};

const linkClass = "text-forest underline underline-offset-4 hover:text-ink";

export default function PrivacyPolicy() {
  return (
    <>
      <header className="mx-auto w-full max-w-[72rem] px-4 sm:px-6">
        <div className="flex min-h-16 items-center py-3">
          <Link href="/" className="inline-flex min-h-11 items-center font-display text-xl font-bold tracking-tight">
            lets<span className="text-forest">.</span>go<span className="text-forest">.</span>code
          </Link>
        </div>
      </header>

      <main id="tresc" className="mx-auto w-full max-w-[72rem] px-4 pt-8 pb-16 sm:px-6 lg:pt-16">
        <article className="max-w-[38rem] space-y-8 [&_h2]:text-2xl [&_h2]:font-bold [&_li]:mt-1 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
          <div>
            <h1 className="text-[clamp(2rem,1.4rem+3vw,3rem)] font-bold">Polityka prywatności</h1>
            <p className="text-ink-soft">
              Opisujemy tu, co dzieje się z danymi, które wysyłają Państwo przez formularz na tej stronie albo
              e-mailem.
            </p>
          </div>

          <section>
            <h2>Kto jest administratorem danych</h2>
            <p>
              Administratorem danych jest [NAZWA FIRMY / IMIĘ I NAZWISKO], [ADRES]. Kontakt w sprawie danych:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>

          <section>
            <h2>Jakie dane zbieramy i po co</h2>
            <p>
              Formularz kontaktowy prosi o imię, adres e-mail i wiadomość. Nazwa firmy i numer telefonu są
              nieobowiązkowe. Używamy tych danych tylko po to, żeby odpowiedzieć na wiadomość i przygotować wycenę.
            </p>
            <p>
              Podstawą jest art. 6 ust. 1 lit. b RODO (działania przed zawarciem umowy, na Państwa prośbę) oraz
              art. 6 ust. 1 lit. f RODO (odpowiedź na wiadomość jako nasz prawnie uzasadniony interes).
            </p>
          </section>

          <section>
            <h2>Komu przekazujemy dane</h2>
            <ul>
              <li>[DOSTAWCA HOSTINGU], na którego serwerach działa strona.</li>
              <li>
                Resend (Resend, Inc., USA), usługa, która dostarcza wiadomość z formularza na naszą skrzynkę.
                Przekazanie danych do USA odbywa się na podstawie [PODSTAWA PRZEKAZANIA, np. standardowe klauzule
                umowne lub Data Privacy Framework].
              </li>
              <li>Dostawca naszej skrzynki e-mail, na którą trafia wiadomość.</li>
            </ul>
            <p>Nie sprzedajemy danych i nie przekazujemy ich nikomu w celach marketingowych.</p>
          </section>

          <section>
            <h2>Jak długo przechowujemy dane</h2>
            <p>
              Wiadomości przechowujemy przez [OKRES PRZECHOWYWANIA], a jeśli dojdzie do współpracy, przez czas
              wymagany przepisami podatkowymi i rachunkowymi.
            </p>
          </section>

          <section>
            <h2>Pliki cookies i statystyki</h2>
            <p>
              Ta strona nie używa plików cookies do śledzenia ani narzędzi analitycznych. Nie wyświetlamy reklam.
            </p>
          </section>

          <section>
            <h2>Państwa prawa</h2>
            <p>Na podstawie RODO mają Państwo prawo do:</p>
            <ul>
              <li>dostępu do swoich danych i otrzymania ich kopii,</li>
              <li>sprostowania danych,</li>
              <li>usunięcia danych,</li>
              <li>ograniczenia przetwarzania,</li>
              <li>przeniesienia danych,</li>
              <li>sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie.</li>
            </ul>
            <p>
              Wystarczy napisać na{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
              </a>
              . Mają Państwo też prawo złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (UODO), ul. Stawki
              2, 00-193 Warszawa.
            </p>
          </section>

          <p className="perforation pt-6">
            <Link href="/" className={`${linkClass} inline-flex min-h-11 items-center font-bold`}>
              Wróć na stronę główną
            </Link>
          </p>
        </article>
      </main>

      <SiteFooter />
    </>
  );
}

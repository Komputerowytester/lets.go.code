import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CONTACT_EMAIL } from "@/lib/contact";

const wrap = "mx-auto w-full max-w-[72rem] px-4 sm:px-6";
const section = "py-12 lg:py-24";
const h2Class = "text-[clamp(1.75rem,1.2rem+2.4vw,2.75rem)] font-bold";
const linkClass = "font-bold text-forest underline underline-offset-4 transition-colors duration-150 ease-out hover:text-ink";

function Tick() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="mt-1 size-5 shrink-0 text-forest"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.5 10.8c1.6 1.2 2.9 2.6 3.9 4.4C9.6 10.4 12.6 6.6 16.8 3.9" />
    </svg>
  );
}

function SectionTitle({ number, id, children }: { number: string; id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className={`${h2Class} flex items-baseline gap-3`}>
      <span className="font-sans text-base font-bold text-ink-soft">{number}</span>
      <span>{children}</span>
    </h2>
  );
}

const SLIP_ITEMS = [
  "telefon, który dzwoni po jednym dotknięciu",
  "adres z linkiem do mapy",
  "godziny otwarcia",
  "oferta albo menu z cenami",
  "formularz kontaktowy",
  "wygodne czytanie na telefonie",
];

const OFFER = [
  {
    name: "Landing page",
    text: "Jedna strona o jednej usłudze albo akcji, na przykład sezonowej wymianie opon. Ma jeden cel: telefon albo wiadomość od klienta.",
  },
  {
    name: "Strona wizytówka",
    text: "Kim Państwo są, co oferują, menu lub cennik, godziny otwarcia, dojazd i kontakt. Kilka podstron albo jedna dłuższa strona.",
  },
  {
    name: "Sklep internetowy",
    text: "Produkty, koszyk, płatności i wysyłka. Zakres zależy od liczby produktów i od tego, jakie płatności i dostawy mają działać.",
  },
];

const STEPS = [
  {
    name: "Rozmowa",
    text: "Piszą Państwo przez formularz albo e-mailem. Pytamy o firmę, o klientów i o to, co strona ma dla nich załatwić.",
  },
  {
    name: "Wycena i plan na piśmie",
    text: "Dostają Państwo zakres, cenę i listę potrzebnych materiałów, na przykład tekstów i zdjęć. Pracę zaczynamy po akceptacji.",
  },
  {
    name: "Projekt z podglądem",
    text: "Pokazujemy stronę pod roboczym adresem. Państwo komentują, my poprawiamy w ramach ustalonego zakresu.",
  },
  {
    name: "Start na domenie",
    text: "Podpinamy stronę pod Państwa domenę, sprawdzamy ją jeszcze raz i pokazujemy, jak zgłaszać zmiany.",
  },
];

const REASONS = [
  {
    name: "Mówimy wprost, że zaczynamy",
    text: "Nie mamy jeszcze klientów ani opinii. Ta strona jest naszą pierwszą realizacją, dlatego pierwsze firmy dostają niższą cenę.",
  },
  {
    name: "Cena i zakres przed startem",
    text: "Kwotę i listę prac dostają Państwo na piśmie. Jeśli coś wychodzi poza zakres, najpierw o tym mówimy i podajemy cenę.",
  },
  {
    name: "Sprawdzone na różnych ekranach",
    text: "Każdą stronę sprawdzamy na telefonie, tablecie i komputerze, zanim pokażemy ją Państwu.",
  },
  {
    name: "Rozmowa z osobą, która robi stronę",
    text: "Pytania i poprawki trafiają prosto do nas, bez pośredników.",
  },
  {
    name: "Kod albo WordPress",
    text: "Wybieramy to, co będzie Państwu łatwiej utrzymać, i tłumaczymy dlaczego.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="tresc">
        <section aria-labelledby="hero-tytul" className={`${wrap} pt-8 pb-12 lg:pt-16 lg:pb-24`}>
          <div className="grid items-start gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            <div className="max-w-[38rem]">
              <h1 id="hero-tytul" className="text-[clamp(2.25rem,1.4rem+4vw,4rem)] font-bold">
                Strona, na której klient szybko znajdzie telefon, adres i ofertę.
              </h1>
              <p className="mt-6 text-lg text-ink-soft">
                Robimy proste strony dla lokalnych firm: warsztatów, restauracji i firm usługowych. Zakres i cenę
                dostają Państwo na piśmie przed startem.
              </p>
              <a
                href="#kontakt"
                className="mt-8 inline-flex min-h-12 items-center rounded-button bg-forest px-6 font-bold text-white transition-colors duration-150 ease-out hover:bg-ink active:translate-y-px"
              >
                Zapytaj o wycenę
              </a>
            </div>

            <aside
              aria-labelledby="kartka-tytul"
              className="rounded-paper bg-paper-deep px-5 pt-5 sm:px-6 lg:mt-4 lg:rotate-[0.6deg]"
            >
              <h2 id="kartka-tytul" className="text-xl font-bold">
                Co zwykle ma strona lokalnej firmy
              </h2>
              <ul className="mt-4 grid gap-2.5">
                {SLIP_ITEMS.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Tick />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="perforation mt-5 py-4 text-ink-soft">Zakres ustalamy razem.</p>
            </aside>
          </div>
        </section>

        <section aria-labelledby="oferta" className={`${wrap} ${section} perforation`}>
          <SectionTitle number="01" id="oferta">
            Co możemy zrobić
          </SectionTitle>
          <p className="mt-4 max-w-[38rem] text-lg">
            Cena: od 500 do 3000 zł, zależnie od zakresu. Dokładną kwotę dostają Państwo na piśmie przed startem.
          </p>

          <ul className="mt-10">
            {OFFER.map((item) => (
              <li
                key={item.name}
                className="grid gap-2 border-t border-dashed border-line py-6 last:border-b md:grid-cols-[16rem_1fr] md:gap-8"
              >
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="max-w-[38rem]">{item.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-4 md:grid-cols-[16rem_1fr] md:gap-8">
            <h3 className="text-xl font-bold">Kod czy WordPress?</h3>
            <div className="max-w-[38rem] space-y-3">
              <p>
                Strona pisana w kodzie jest szybka i nie wymaga aktualizacji wtyczek. Zmiany wprowadzamy wtedy my.
              </p>
              <p>
                Na WordPressie sami Państwo zmienią tekst, ceny czy godziny otwarcia w panelu. Przy wycenie
                doradzimy, co lepiej pasuje do Państwa firmy.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="promocja" className={`${section} bg-paper-deep`}>
          <div className={wrap}>
            <SectionTitle number="02" id="promocja">
              Promocja startowa
            </SectionTitle>

            <div className="mt-8 max-w-[44rem] rounded-paper border border-line bg-paper p-5 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div>
                  <p className="text-lg">Strona dla pierwszych 3 firm, które się zgłoszą:</p>
                  <p className="mt-2 font-display text-[clamp(3rem,2rem+5vw,5rem)] leading-none font-bold text-brick">
                    750 zł
                  </p>
                </div>
                <Image
                  src="/stamp.svg"
                  alt="Pieczątka: promocja dla pierwszych 3 firm"
                  width={160}
                  height={96}
                  className="h-auto w-32 sm:w-40"
                />
              </div>

              <ul className="mt-6 grid gap-2.5">
                <li className="flex gap-3">
                  <Tick />
                  <span>Zakres strony ustalamy na początku i zapisujemy w wycenie.</span>
                </li>
                <li className="flex gap-3">
                  <Tick />
                  <span>
                    Na życzenie stała opieka co miesiąc: hosting, domena i drobne zmiany. Jej cenę podajemy osobno,
                    przed startem.
                  </span>
                </li>
              </ul>

              <p className="perforation mt-6 pt-5">
                <a href="#kontakt" className={`${linkClass} inline-flex min-h-11 items-center`}>
                  Zapytaj o promocję
                </a>
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="jak-pracujemy" className={`${wrap} ${section}`}>
          <SectionTitle number="03" id="jak-pracujemy">
            Jak pracujemy
          </SectionTitle>
          <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step, index) => (
              <li key={step.name} className="border-t-2 border-ink pt-4">
                <p className="font-display text-3xl font-bold text-forest" aria-hidden="true">
                  {index + 1}
                </p>
                <h3 className="mt-2 text-xl font-bold">{step.name}</h3>
                <p className="mt-2 text-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="dlaczego-my" className={`${wrap} ${section} perforation`}>
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <SectionTitle number="04" id="dlaczego-my">
              Dlaczego my
            </SectionTitle>
            <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {REASONS.map((reason) => (
                <div key={reason.name}>
                  <dt className="font-bold">{reason.name}</dt>
                  <dd className="mt-1 text-ink-soft">{reason.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="kontakt" className={`${section} bg-paper-deep`}>
          <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16`}>
            <div>
              <SectionTitle number="05" id="kontakt">
                Kontakt
              </SectionTitle>
              <p className="mt-4 text-lg">
                Proszę napisać kilka słów o firmie i o tym, czego Państwo potrzebują. Odpiszemy z pytaniami albo
                z propozycją rozmowy.
              </p>
              <p className="mt-6">Wolą Państwo zwykły e-mail?</p>
              <p>
                <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkClass} inline-flex min-h-11 items-center text-lg`}>
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>

            <div>
              <ContactForm />
              <p className="mt-6 text-sm text-ink-soft">
                Dane z formularza wykorzystujemy tylko po to, żeby odpowiedzieć. Szczegóły są w{" "}
                <Link href="/polityka-prywatnosci" className="text-forest underline underline-offset-4 hover:text-ink">
                  polityce prywatności
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

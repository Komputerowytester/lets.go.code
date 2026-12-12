import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-bricolage",
});

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-atkinson",
});

const title = "letsgocode.pl: strony internetowe dla lokalnych firm";
const description =
  "Proste strony dla warsztatów, restauracji i firm usługowych: landing page, wizytówka albo sklep, od 500 do 3000 zł. Pierwsze 3 firmy: strona za 750 zł.";

export const metadata: Metadata = {
  metadataBase: new URL("https://letsgocode.pl"),
  title: { default: title, template: "%s | letsgocode.pl" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "/",
    siteName: "letsgocode.pl",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#f3efe6",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" className={`${bricolage.variable} ${atkinson.variable}`}>
      <body className="bg-paper text-ink antialiased">
        <a
          href="#tresc"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-button focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
        >
          Przejdź do treści
        </a>
        {children}
      </body>
    </html>
  );
}

import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/contact";

const linkClass =
  "inline-flex min-h-11 items-center text-ink underline underline-offset-4 transition-colors duration-150 ease-out hover:text-forest";

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-[72rem] px-4 sm:px-6">
      <div className="perforation flex flex-col gap-2 py-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
        <Link href="/" className="inline-flex min-h-11 items-center font-display text-lg font-bold">
          lets<span className="text-forest">.</span>go<span className="text-forest">.</span>code
        </Link>
        <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
          {CONTACT_EMAIL}
        </a>
        <Link href="/polityka-prywatnosci" className={linkClass}>
          Polityka prywatności
        </Link>
        <p className="text-ink-soft sm:ml-auto">© {new Date().getFullYear()} letsgocode.pl</p>
      </div>
    </footer>
  );
}

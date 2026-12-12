"use client";

import { useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "#oferta", label: "Oferta" },
  { href: "#promocja", label: "Promocja" },
  { href: "#jak-pracujemy", label: "Jak pracujemy" },
  { href: "#dlaczego-my", label: "Dlaczego my" },
  { href: "#kontakt", label: "Kontakt" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="mx-auto max-w-[72rem] px-4 sm:px-6">
      <div className="flex min-h-16 items-center justify-between gap-4 py-3">
        <a
          href="#"
          className="inline-flex min-h-11 items-center font-display text-xl font-bold tracking-tight text-ink no-underline"
          aria-label="lets.go.code, początek strony"
        >
          lets<span className="text-forest">.</span>go<span className="text-forest">.</span>code
        </a>

        <nav aria-label="Główna" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-button px-3 text-ink-soft underline-offset-4 transition-colors duration-150 ease-out hover:text-ink hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="inline-flex min-h-11 items-center gap-2 rounded-button border border-ink-soft px-4 font-bold transition-colors duration-150 ease-out hover:bg-paper-deep active:translate-y-px md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobilne"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Zamknij" : "Menu"}
        </button>
      </div>

      <nav id="menu-mobilne" aria-label="Główna, wersja mobilna" hidden={!open} className="pb-4 md:hidden">
        <ul className="perforation">
          {LINKS.map((link) => (
            <li key={link.href} className="border-b border-dashed border-line">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center text-lg text-ink transition-colors duration-150 ease-out hover:text-forest"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

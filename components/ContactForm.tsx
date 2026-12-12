"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  CONTACT_EMAIL,
  LIMITS,
  readContactInput,
  validateContact,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success" }
  | { kind: "error"; message: string };

const FIELD_ORDER: ContactField[] = ["imie", "firma", "email", "telefon", "wiadomosc"];

const inputClass =
  "block w-full min-h-12 rounded-paper border border-ink-soft bg-paper px-3 py-2 text-ink transition-colors duration-150 ease-out hover:border-ink aria-[invalid=true]:border-brick aria-[invalid=true]:border-2";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function focusFirstInvalid(found: ContactErrors) {
    const first = FIELD_ORDER.find((field) => found[field]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = readContactInput(Object.fromEntries(new FormData(event.currentTarget)));
    const found = validateContact(input);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus({ kind: "idle" });
      focusFirstInvalid(found);
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const json = (await res.json().catch(() => null)) as
        | { ok?: boolean; message?: string; errors?: ContactErrors }
        | null;

      if (res.ok && json?.ok === true) {
        formRef.current?.reset();
        setStatus({ kind: "success" });
        return;
      }
      if (json?.errors) {
        setErrors(json.errors);
        focusFirstInvalid(json.errors);
      }
      setStatus({
        kind: "error",
        message: json?.message ?? "Nie udało się wysłać wiadomości.",
      });
    } catch {
      setStatus({
        kind: "error",
        message: "Brak połączenia z serwerem. Wiadomość nie została wysłana.",
      });
    }
  }

  function field(name: ContactField, label: string, hint?: string) {
    const error = errors[name];
    const describedBy = [hint ? `${name}-podpowiedz` : null, error ? `${name}-blad` : null]
      .filter(Boolean)
      .join(" ");
    const common = {
      id: name,
      name,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": describedBy || undefined,
      className: inputClass,
    };

    return (
      <div className="grid content-start gap-1.5">
        <label htmlFor={name} className="font-bold">
          {label}
        </label>
        {hint ? (
          <p id={`${name}-podpowiedz`} className="text-sm text-ink-soft">
            {hint}
          </p>
        ) : null}
        {name === "wiadomosc" ? (
          <textarea {...common} rows={6} maxLength={LIMITS.wiadomoscMax} className={`${inputClass} resize-y`} />
        ) : (
          <input
            {...common}
            type={name === "email" ? "email" : name === "telefon" ? "tel" : "text"}
            autoComplete={
              name === "imie" ? "given-name" : name === "firma" ? "organization" : name === "email" ? "email" : "tel"
            }
            maxLength={LIMITS[name]}
          />
        )}
        {error ? (
          <p id={`${name}-blad`} className="text-sm font-bold text-brick">
            Błąd: {error}
          </p>
        ) : null}
      </div>
    );
  }

  const sending = status.kind === "sending";

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-5" aria-describedby="pola-wymagane">
      <p id="pola-wymagane" className="text-ink-soft">
        Pola imię, e-mail i wiadomość są wymagane.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        {field("imie", "Imię")}
        {field("firma", "Firma", "Nieobowiązkowe.")}
        {field("email", "E-mail")}
        {field("telefon", "Telefon", "Nieobowiązkowe. Przyda się, jeśli wolą Państwo rozmowę telefoniczną.")}
      </div>
      {field("wiadomosc", "Wiadomość", "Czym zajmuje się firma i jakiej strony Państwo potrzebują.")}

      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="strona">Zostaw to pole puste</label>
        <input id="strona" name="strona" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex min-h-12 items-center rounded-button bg-forest px-6 font-bold text-white transition-colors duration-150 ease-out hover:bg-ink active:translate-y-px disabled:bg-ink-soft/40 disabled:text-ink"
        >
          {sending ? "Wysyłanie..." : "Wyślij wiadomość"}
        </button>
      </div>

      <div aria-live="polite">
        {status.kind === "success" ? (
          <p role="status" className="perforation pt-4 font-bold text-forest">
            Dziękujemy, wiadomość dotarła. Odpowiemy na podany adres e-mail.
          </p>
        ) : null}
      </div>
      {status.kind === "error" ? (
        <div role="alert" className="perforation pt-4">
          <p className="font-bold text-brick">Błąd: {status.message}</p>
          <p className="mt-1">
            Można też napisać bezpośrednio na{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold text-forest underline underline-offset-4 hover:text-ink">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      ) : null}
    </form>
  );
}

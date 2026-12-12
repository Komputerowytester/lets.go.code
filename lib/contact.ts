export const CONTACT_EMAIL = "code@letsgocode.pl";

export type ContactField = "imie" | "firma" | "email" | "telefon" | "wiadomosc";

export type ContactInput = Record<ContactField, string> & { strona: string };

export type ContactErrors = Partial<Record<ContactField, string>>;

export const LIMITS = {
  imie: 80,
  firma: 120,
  email: 160,
  telefon: 30,
  wiadomoscMin: 10,
  wiadomoscMax: 5000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9][0-9 ()-]{5,}[0-9]$/;

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function readContactInput(source: unknown): ContactInput {
  const data = (source && typeof source === "object" ? source : {}) as Record<string, unknown>;
  return {
    imie: text(data.imie),
    firma: text(data.firma),
    email: text(data.email),
    telefon: text(data.telefon),
    wiadomosc: text(data.wiadomosc),
    strona: text(data.strona),
  };
}

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};

  if (!input.imie) errors.imie = "Proszę wpisać imię.";
  else if (input.imie.length > LIMITS.imie) errors.imie = `Imię może mieć najwyżej ${LIMITS.imie} znaków.`;

  if (input.firma.length > LIMITS.firma) errors.firma = `Nazwa firmy może mieć najwyżej ${LIMITS.firma} znaków.`;

  if (!input.email) errors.email = "Proszę wpisać adres e-mail.";
  else if (input.email.length > LIMITS.email || !EMAIL_PATTERN.test(input.email))
    errors.email = "Ten adres e-mail wygląda na niepełny. Proszę sprawdzić znak @ i domenę.";

  if (input.telefon && (input.telefon.length > LIMITS.telefon || !PHONE_PATTERN.test(input.telefon)))
    errors.telefon = "Numer może zawierać cyfry, spacje, myślniki i znak + na początku.";

  if (!input.wiadomosc) errors.wiadomosc = "Proszę napisać kilka słów o tym, czego Państwo potrzebują.";
  else if (input.wiadomosc.length < LIMITS.wiadomoscMin)
    errors.wiadomosc = "Wiadomość jest za krótka. Proszę dopisać kilka słów.";
  else if (input.wiadomosc.length > LIMITS.wiadomoscMax)
    errors.wiadomosc = `Wiadomość może mieć najwyżej ${LIMITS.wiadomoscMax} znaków.`;

  return errors;
}

export function isSpam(input: ContactInput): boolean {
  return input.strona.length > 0;
}

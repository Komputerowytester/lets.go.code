import { Resend } from "resend";
import { CONTACT_EMAIL, isSpam, readContactInput, validateContact } from "@/lib/contact";

const NOT_LIVE = "Formularz chwilowo nie działa, wiadomość nie została wysłana.";
const SEND_FAILED = "Nie udało się wysłać wiadomości. Prosimy spróbować później.";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: "Nieprawidłowe dane formularza." }, { status: 400 });
  }

  const input = readContactInput(body);
  if (isSpam(input)) {
    return Response.json({ ok: false, message: SEND_FAILED }, { status: 400 });
  }

  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, message: "Formularz ma błędy.", errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!apiKey || !from) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_FROM is not set, message not sent.");
    return Response.json({ ok: false, message: NOT_LIVE }, { status: 503 });
  }

  const lines = [
    `Imię: ${input.imie}`,
    `Firma: ${input.firma || "(nie podano)"}`,
    `E-mail: ${input.email}`,
    `Telefon: ${input.telefon || "(nie podano)"}`,
    "",
    input.wiadomosc,
  ];

  const sender = `${input.imie}${input.firma ? `, ${input.firma}` : ""}`.replace(/\s+/g, " ");

  try {
    const { data, error } = await new Resend(apiKey).emails.send({
      from,
      to: process.env.CONTACT_TO || CONTACT_EMAIL,
      replyTo: input.email,
      subject: `Zapytanie ze strony: ${sender}`,
      text: lines.join("\n"),
    });
    if (error || !data?.id) {
      console.error("Contact form: Resend rejected the message.", error);
      return Response.json({ ok: false, message: SEND_FAILED }, { status: 502 });
    }
  } catch (err) {
    console.error("Contact form: Resend request failed.", err);
    return Response.json({ ok: false, message: SEND_FAILED }, { status: 502 });
  }

  return Response.json({ ok: true });
}

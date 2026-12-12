import { test } from "node:test";
import assert from "node:assert/strict";
import { isSpam, readContactInput, validateContact } from "./contact.ts";

const valid = {
  imie: "Anna",
  firma: "Warsztat",
  email: "anna@example.pl",
  telefon: "+48 600 100 200",
  wiadomosc: "Potrzebuję prostej strony z godzinami otwarcia.",
  strona: "",
};

test("accepts a complete message", () => {
  assert.deepEqual(validateContact(readContactInput(valid)), {});
});

test("firma and telefon are optional", () => {
  assert.deepEqual(validateContact(readContactInput({ ...valid, firma: "", telefon: "" })), {});
});

test("requires imie, email and wiadomosc", () => {
  const errors = validateContact(readContactInput({}));
  assert.deepEqual(Object.keys(errors).sort(), ["email", "imie", "wiadomosc"]);
});

test("rejects a malformed email and phone", () => {
  const errors = validateContact(readContactInput({ ...valid, email: "anna@", telefon: "abc" }));
  assert.ok(errors.email);
  assert.ok(errors.telefon);
});

test("rejects a too short message", () => {
  assert.ok(validateContact(readContactInput({ ...valid, wiadomosc: "Hej" })).wiadomosc);
});

test("trims input and ignores non-string values", () => {
  const input = readContactInput({ ...valid, imie: "  Anna  ", firma: 42 });
  assert.equal(input.imie, "Anna");
  assert.equal(input.firma, "");
});

test("a filled honeypot is spam", () => {
  assert.equal(isSpam(readContactInput({ ...valid, strona: "http://spam.example" })), true);
  assert.equal(isSpam(readContactInput(valid)), false);
});

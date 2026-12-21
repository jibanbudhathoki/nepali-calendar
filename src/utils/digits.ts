import type { Language } from "../types";
export function digits(value: string | number, lang: Language = "en") {
  return lang === "ne"
    ? String(value).replace(/\d/g, (n) => "०१२३४५६७८९"[Number(n)])
    : String(value);
}

export function asciiDigits(value: string) {
  return value.replace(/[०-९]/g, (ch) => String("०१२३४५६७८९".indexOf(ch)));
}

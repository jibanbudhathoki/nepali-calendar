"use strict";

export function digits(value, lang = "en") {
  return lang === "ne" ? String(value).replace(/\d/g, n => "०१२३४५६७८९"[Number(n)]) : String(value);
}
export function asciiDigits(value) {
  return value.replace(/[०-९]/g, ch => String("०१२३४५६७८९".indexOf(ch)));
}
//# sourceMappingURL=digits.js.map
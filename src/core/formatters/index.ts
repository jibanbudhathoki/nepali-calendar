import type { CivilDate } from "../../types";
import type { Language } from "../../types";
import { digits } from "../../utils/digits";
import { monthNames } from "../../locales";
import { ordinal } from "../converters/ordinal";
export { digits };
export function iso(d: CivilDate) {
  return [
    d.year,
    String(d.month).padStart(2, "0"),
    String(d.day).padStart(2, "0"),
  ].join("-");
}
export function formatBS(d: CivilDate, lang: Language = "en") {
  ordinal(d);
  return digits(
    d.day + " " + monthNames[lang][d.month - 1] + " " + d.year,
    lang,
  );
}

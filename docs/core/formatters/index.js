"use strict";

import { digits } from "../../utils/digits.js";
import { monthNames } from "../../locales/index.js";
import { ordinal } from "../converters/ordinal.js";
export { digits };
export function iso(d) {
  return [d.year, String(d.month).padStart(2, "0"), String(d.day).padStart(2, "0")].join("-");
}
export function formatBS(d, lang = "en") {
  ordinal(d);
  return digits(d.day + " " + monthNames[lang][d.month - 1] + " " + d.year, lang);
}
//# sourceMappingURL=index.js.map
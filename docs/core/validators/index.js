"use strict";

import { months } from "../../data/months.js";
import { asciiDigits } from "../../utils/digits.js";
export function daysInMonth(year, month) {
  const n = months[year - 2000]?.[month - 1];
  if (!Number.isInteger(year) || !Number.isInteger(month) || !n) throw new RangeError("Invalid or unsupported BS month");
  return n;
}
export function isValidBS(d) {
  return !!d && [d.year, d.month, d.day].every(Number.isInteger) && d.day >= 1 && d.day <= (months[d.year - 2000]?.[d.month - 1] ?? 0);
}
/** Accept ASCII and Devanagari digits with consistent separators. */
export function parseBS(input) {
  const raw = asciiDigits(input.trim());
  const m = /^(\d{4})([-/.])(\d{1,2})\2(\d{1,2})$/.exec(raw);
  if (!m) return null;
  const d = {
    year: +m[1],
    month: +m[3],
    day: +m[4]
  };
  return isValidBS(d) ? d : null;
}
//# sourceMappingURL=index.js.map
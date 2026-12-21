"use strict";

import { fromOrdinal, ordinal } from "./ordinal.js";
export * from "./ordinal.js";
const epoch = Date.UTC(1943, 3, 14),
  dayMs = 86400000;
function utcDay(date) {
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate()
  };
}
export function bsToAd(d) {
  return utcDay(new Date(epoch + ordinal(d) * dayMs));
}
export function adToBs(d) {
  const t = Date.UTC(d.year, d.month - 1, d.day);
  const valid = utcDay(new Date(t));
  if (valid.year !== d.year || valid.month !== d.month || valid.day !== d.day) throw new RangeError("Invalid Gregorian date");
  return fromOrdinal((t - epoch) / dayMs);
}
export function today(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kathmandu",
    day: "numeric",
    month: "numeric",
    year: "numeric"
  }).formatToParts(now);
  const read = type => Number(parts.find(p => p.type === type)?.value);
  return adToBs({
    year: read("year"),
    month: read("month"),
    day: read("day")
  });
}
//# sourceMappingURL=index.js.map
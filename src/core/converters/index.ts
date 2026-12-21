import type { CivilDate } from "../../types";
import { fromOrdinal, ordinal } from "./ordinal";
export * from "./ordinal";
const epoch = Date.UTC(1943, 3, 14),
  dayMs = 86400000;
function utcDay(date: Date): CivilDate {
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  };
}
export function bsToAd(d: CivilDate) {
  return utcDay(new Date(epoch + ordinal(d) * dayMs));
}
export function adToBs(d: CivilDate) {
  const t = Date.UTC(d.year, d.month - 1, d.day);
  const valid = utcDay(new Date(t));
  if (valid.year !== d.year || valid.month !== d.month || valid.day !== d.day)
    throw new RangeError("Invalid Gregorian date");
  return fromOrdinal((t - epoch) / dayMs);
}
export function today(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kathmandu",
    day: "numeric",
    month: "numeric",
    year: "numeric",
  }).formatToParts(now);
  const read = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value);
  return adToBs({ year: read("year"), month: read("month"), day: read("day") });
}

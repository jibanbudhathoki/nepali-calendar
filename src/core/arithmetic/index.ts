import type { CivilDate } from "../../types";
import { ordinal, fromOrdinal } from "../converters/ordinal";
import { daysInMonth } from "../validators";
export function addDays(d: CivilDate, n: number) {
  return fromOrdinal(ordinal(d) + n);
}
export function differenceInDays(a: CivilDate, b: CivilDate) {
  return ordinal(a) - ordinal(b);
}
export function addMonths(d: CivilDate, n: number): CivilDate {
  ordinal(d);
  if (!Number.isInteger(n)) throw new RangeError("Expected integer months");
  const index = d.year * 12 + d.month - 1 + n,
    year = Math.floor(index / 12),
    month = (index % 12) + 1;
  return { year, month, day: Math.min(d.day, daysInMonth(year, month)) };
}

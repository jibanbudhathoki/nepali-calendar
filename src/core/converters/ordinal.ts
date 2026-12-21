import type { CivilDate } from "../../types";
import { months } from "../../data/months";
import { isValidBS } from "../validators";
const offsets = [0];
for (const row of months)
  for (const days of row) offsets.push(offsets[offsets.length - 1] + days);
export const totalDays = offsets[offsets.length - 1];
export const minDate: CivilDate = Object.freeze({
  year: 2000,
  month: 1,
  day: 1,
});
export const maxDate: CivilDate = Object.freeze({
  year: 1999 + months.length,
  month: 12,
  day: months[months.length - 1][11],
});
export function ordinal(d: CivilDate) {
  if (!isValidBS(d))
    throw new RangeError("Invalid BS date or outside 2000–2090 BS");
  return offsets[(d.year - 2000) * 12 + d.month - 1] + d.day - 1;
}
export function fromOrdinal(n: number): CivilDate {
  if (!Number.isInteger(n) || n < 0 || n >= totalDays)
    throw new RangeError("Outside 2000–2090 BS");
  let lo = 0,
    hi = offsets.length - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (offsets[mid] <= n) lo = mid;
    else hi = mid;
  }
  return {
    year: 2000 + Math.floor(lo / 12),
    month: (lo % 12) + 1,
    day: n - offsets[lo] + 1,
  };
}

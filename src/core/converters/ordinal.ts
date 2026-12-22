import type { CivilDate } from "../../types";
import { months } from "../../data/months";
import { daysInMonth } from "../validators";

// A direct day-to-month index costs two bytes per supported day. Each
// conversion uses a single indexed lookup, including at BS year boundaries.
const lengths = months.flat();
export const totalDays = lengths.reduce((sum, length) => sum + length, 0);
const owner = new Uint16Array(totalDays);
const start = new Uint32Array(lengths.length);
let cursor = 0;
lengths.forEach((length, month) => {
  start[month] = cursor;
  owner.fill(month, cursor, cursor + length);
  cursor += length;
});
export function fromOrdinal(n: number): CivilDate {
  if (!Number.isInteger(n) || n < 0 || n >= totalDays)
    throw new RangeError("Outside supported BS calendar");
  const index = owner[n];
  return {
    year: 2000 + Math.trunc(index / 12),
    month: 1 + (index % 12),
    day: 1 + n - start[index],
  };
}
export const minDate = Object.freeze(fromOrdinal(0));
export const maxDate = Object.freeze(fromOrdinal(totalDays - 1));
export function ordinal(date: CivilDate): number {
  if (
    !date ||
    !Number.isInteger(date.day) ||
    date.day < 1 ||
    date.day > daysInMonth(date.year, date.month)
  )
    throw new RangeError("Invalid BS date");
  return start[12 * (date.year - minDate.year) + date.month - 1] + date.day - 1;
}

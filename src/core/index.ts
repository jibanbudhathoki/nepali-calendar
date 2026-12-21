import { months } from "./months";

/** Months and days start at one. Dates never carry a time of day. */
export type CivilDate = Readonly<{ year: number; month: number; day: number }>;
export type Language = "en" | "ne";
export type CalendarDate = { bs: CivilDate; ad: CivilDate; weekday: number };
export const monthNames = {
  en: "Baisakh Jestha Asar Shrawan Bhadra Ashwin Kartik Mangsir Poush Magh Falgun Chaitra".split(
    " ",
  ),
  ne: "वैशाख जेठ असार साउन भदौ असोज कात्तिक मंसिर पुस माघ फागुन चैत".split(" "),
};
export const weekdays = {
  en: "Sun Mon Tue Wed Thu Fri Sat".split(" "),
  ne: "आइत सोम मंगल बुध बिही शुक्र शनि".split(" "),
};
export function digits(value: string | number, lang: Language = "en") {
  return lang === "ne"
    ? String(value).replace(/\d/g, (n) => "०१२३४५६७८९"[Number(n)])
    : String(value);
}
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
const epoch = Date.UTC(1943, 3, 14),
  dayMs = 86400000;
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
export function daysInMonth(year: number, month: number) {
  const n = months[year - 2000]?.[month - 1];
  if (!Number.isInteger(year) || !Number.isInteger(month) || !n)
    throw new RangeError("Invalid or unsupported BS month");
  return n;
}
export function isValidBS(d: CivilDate) {
  return (
    !!d &&
    [d.year, d.month, d.day].every(Number.isInteger) &&
    d.day >= 1 &&
    d.day <= (months[d.year - 2000]?.[d.month - 1] ?? 0)
  );
}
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
export function describeDate(bs: CivilDate): CalendarDate {
  return { bs, ad: bsToAd(bs), weekday: (ordinal(bs) + 3) % 7 };
}
export function monthGrid(year: number, month: number) {
  const first = describeDate({ year, month, day: 1 });
  const length = daysInMonth(year, month);
  return Array.from(
    { length: Math.ceil((first.weekday + length) / 7) * 7 },
    (_, i) => {
      const day = i - first.weekday + 1;
      return day < 1 || day > length
        ? null
        : describeDate({ year, month, day });
    },
  );
}

export { holidays2083 } from "./holidays";
/** Accept ASCII and Devanagari digits with consistent separators. */
export function parseBS(input: string): CivilDate | null {
  const raw = input
    .trim()
    .replace(/[०-९]/g, (ch) => String("०१२३४५६७८९".indexOf(ch)));
  const m = /^(\d{4})([-/.])(\d{1,2})\2(\d{1,2})$/.exec(raw);
  if (!m) return null;
  const d = { year: +m[1], month: +m[3], day: +m[4] };
  return isValidBS(d) ? d : null;
}
export function weekGrid(anchor: CivilDate) {
  const sunday = ordinal(anchor) - describeDate(anchor).weekday;
  return Array.from({ length: 7 }, (_, i) =>
    sunday + i < 0 || sunday + i >= totalDays
      ? null
      : describeDate(fromOrdinal(sunday + i)),
  );
}

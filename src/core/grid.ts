import type { CivilDate, CalendarDate } from "../types";
import { bsToAd, ordinal, fromOrdinal, totalDays } from "./converters";
import { daysInMonth } from "./validators";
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

export function weekGrid(anchor: CivilDate) {
  const sunday = ordinal(anchor) - describeDate(anchor).weekday;
  return Array.from({ length: 7 }, (_, i) =>
    sunday + i < 0 || sunday + i >= totalDays
      ? null
      : describeDate(fromOrdinal(sunday + i)),
  );
}

import { adToBs, minDate, maxDate } from "./converters";
export const englishMonths = {
  en: "January February March April May June July August September October November December".split(
    " ",
  ),
  ne: "जनवरी फेब्रुअरी मार्च अप्रिल मे जुन जुलाई अगस्ट सेप्टेम्बर अक्टोबर नोभेम्बर डिसेम्बर".split(
    " ",
  ),
};
export function gregorianGrid(year: number, month: number) {
  const min = bsToAd(minDate),
    max = bsToAd(maxDate);
  const start = year === min.year && month === min.month ? min.day : 1;
  const first = describeDate(adToBs({ year, month, day: start }));
  const last =
    year === max.year && month === max.month
      ? max.day
      : new Date(Date.UTC(year, month, 0)).getUTCDate();
  const offset = first.weekday - start + 1;
  return Array.from({ length: Math.ceil((last + offset) / 7) * 7 }, (_, i) => {
    const day = i - offset + 1;
    return day < start || day > last
      ? null
      : describeDate(fromOrdinal(ordinal(first.bs) + day - start));
  });
}

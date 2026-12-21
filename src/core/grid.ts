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

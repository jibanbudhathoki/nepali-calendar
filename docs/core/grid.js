"use strict";

import { bsToAd, ordinal, fromOrdinal, totalDays } from "./converters/index.js";
import { daysInMonth } from "./validators/index.js";
export function describeDate(bs) {
  return {
    bs,
    ad: bsToAd(bs),
    weekday: (ordinal(bs) + 3) % 7
  };
}
export function monthGrid(year, month) {
  const first = describeDate({
    year,
    month,
    day: 1
  });
  const length = daysInMonth(year, month);
  return Array.from({
    length: Math.ceil((first.weekday + length) / 7) * 7
  }, (_, i) => {
    const day = i - first.weekday + 1;
    return day < 1 || day > length ? null : describeDate({
      year,
      month,
      day
    });
  });
}
export function weekGrid(anchor) {
  const sunday = ordinal(anchor) - describeDate(anchor).weekday;
  return Array.from({
    length: 7
  }, (_, i) => sunday + i < 0 || sunday + i >= totalDays ? null : describeDate(fromOrdinal(sunday + i)));
}
//# sourceMappingURL=grid.js.map
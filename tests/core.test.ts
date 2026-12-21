import { it, expect } from "vitest";
import {
  adToBs,
  bsToAd,
  fromOrdinal,
  ordinal,
  iso,
  addDays,
  addMonths,
  daysInMonth,
  monthGrid,
  minDate,
  maxDate,
  totalDays,
  today,
  formatBS,
} from "../src/core";
it("round-trips every date and follows an independent UTC day counter", () => {
  for (let i = 0; i < totalDays; i++) {
    const d = fromOrdinal(i);
    const ad = bsToAd(d);
    if (
      ordinal(adToBs(ad)) !== i ||
      iso(ad) !== new Date(Date.UTC(1943, 3, 14 + i)).toISOString().slice(0, 10)
    )
      throw Error(iso(d));
  }
  expect(fromOrdinal(totalDays - 1)).toEqual(maxDate);
});
it("checks reference dates and Nepal midnight", () => {
  const d = { year: 2083, month: 9, day: 6 };
  expect(iso(bsToAd(d))).toBe("2026-12-21");
  expect(formatBS(d, "ne")).toBe("६ पुस २०८३");
  expect(today(new Date("2026-04-13T18:15:00Z"))).toEqual({
    year: 2083,
    month: 1,
    day: 1,
  });
  expect(today(new Date("2026-04-13T18:14:59Z")).year).toBe(2082);
  expect(iso(bsToAd({ year: 2083, month: 4, day: 1 }))).toBe("2026-07-17");
});
it("handles leap days, 32-day months, invalid inputs and limits", () => {
  const leap = { year: 2024, month: 2, day: 29 };
  expect(bsToAd(adToBs(leap))).toEqual(leap);
  expect(() => adToBs({ ...leap, year: 2023 })).toThrow();
  expect(() => addDays(minDate, -1)).toThrow();
  expect(() => addDays(maxDate, 1)).toThrow();
  expect(() => bsToAd({ ...minDate, day: 31 })).toThrow();
  expect(addMonths({ year: 2083, month: 3, day: 32 }, 1).day).toBe(31);
});
it("aligns all month grids Sunday first", () => {
  for (let year = 2000; year <= 2090; year++)
    for (let month = 1; month <= 12; month++) {
      const grid = monthGrid(year, month);
      expect(grid.length % 7).toBe(0);
      expect(grid.filter(Boolean)).toHaveLength(daysInMonth(year, month));
      expect(grid.every((d, i) => !d || d.weekday === i % 7)).toBe(true);
    }
});

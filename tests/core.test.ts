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
  for (let year = 2000; year <= 2100; year++)
    for (let month = 1; month <= 12; month++) {
      const grid = monthGrid(year, month);
      expect(grid.length % 7).toBe(0);
      expect(grid.filter(Boolean)).toHaveLength(daysInMonth(year, month));
      expect(grid.every((d, i) => !d || d.weekday === i % 7)).toBe(true);
    }
});

import { parseBS, holidays2083, weekGrid } from "../src/core";
it("parses Nepali numerals and rejects malformed or unsupported dates", () => {
  expect(parseBS("२०८३/१/२")).toEqual({ year: 2083, month: 1, day: 2 });
  for (const s of ["2083/1-1", "2101-01-01", "2083-01-32", "2083-01-01x"])
    expect(parseBS(s)).toBeNull();
  expect(weekGrid(minDate)[0]).toBeNull();
  expect(weekGrid(maxDate)).toHaveLength(7);
});
it("limits festival data to the published year", () => {
  expect(holidays2083.filter((h) => h.en === "Dashain")).toHaveLength(7);
  expect(holidays2083.filter((h) => h.en === "Tihar")).toHaveLength(5);
  for (const { ad } of holidays2083) {
    const [year, month, day] = ad.split("-").map(Number);
    expect(adToBs({ year, month, day }).year).toBe(2083);
  }
});

import { holidaysFor } from "../src/core";
import { readFileSync } from "node:fs";
it("matches the observed month starts and every Gregorian civil day between them", () => {
  const rows = readFileSync("data/month-starts.csv", "utf8")
    .trim()
    .split(/\r?\n/)
    .slice(1);
  expect(totalDays).toBe(36890);
  expect(iso(maxDate)).toBe("2100-12-31");
  expect(iso(bsToAd(maxDate))).toBe("2044-04-12");
  for (const row of rows.slice(0, -1)) {
    const [year, ...anchors] = row.split(",");
    anchors.forEach((stamp, index) => {
      const start = Date.parse(stamp + "T00:00:00Z");
      const month = index + 1;
      for (let day = 1; day <= daysInMonth(+year, month); day++) {
        const date = { year: +year, month, day };
        const actual = bsToAd(date);
        const expected = new Date(start + (day - 1) * 86400000);
        if (
          iso(actual) !== expected.toISOString().slice(0, 10) ||
          iso(adToBs(actual)) !== iso(date)
        )
          throw Error(iso(date));
      }
    });
  }
});
it("matches the first Saturday in each 2083 Gazette month", () => {
  [5, 2, 6, 2, 6, 3, 7, 5, 4, 2, 1, 6].forEach((day, i) => {
    const { year, month, day: d } = bsToAd({ year: 2083, month: i + 1, day });
    expect(new Date(Date.UTC(year, month - 1, d)).getUTCDay()).toBe(6);
  });
});
it("keeps overlapping, scoped, amended and multi-day holidays distinct", () => {
  const on = (month: number, day: number) => ({ year: 2083, month, day });
  expect(holidaysFor(on(1, 18), "national")).toHaveLength(2);
  expect(holidaysFor(on(5, 23))[0].ad).toBe("2026-09-08");
  expect(holidaysFor(on(6, 9), "national")).toEqual([]);
  expect(holidaysFor(on(6, 9), "valley")).toHaveLength(1);
  expect(holidaysFor(on(7, 6))[0].en).toBe("Dashain");
  expect(holidaysFor(on(7, 7))).toEqual([]);
  expect(holidaysFor(on(9, 10))[0].ad).toBe("2026-12-25");
  expect(holidaysFor({ year: 2100, month: 1, day: 1 })).toEqual([]);
});
it("rejects out-of-range endpoints and invalid fields, accepts leap year 2000", () => {
  for (const [year, month, day] of [
    [1943, 4, 13],
    [2044, 4, 13],
    [2024, 2, 30],
    [2001, 2, 29],
    [2026, 1, 1.5],
    [2025, 0, 1],
    [1900, 2, 29],
  ])
    expect(() => adToBs({ year, month, day })).toThrow(RangeError);
  expect(iso(bsToAd(adToBs({ year: 2000, month: 2, day: 29 })))).toBe(
    "2000-02-29",
  );
});
it("pins all civil month boundaries in the national 2083 calendar", () => {
  const anchors = [
    "2026-04-14",
    "2026-05-15",
    "2026-06-15",
    "2026-07-17",
    "2026-08-17",
    "2026-09-17",
    "2026-10-18",
    "2026-11-17",
    "2026-12-16",
    "2027-01-15",
    "2027-02-13",
    "2027-03-15",
    "2027-04-14",
  ];
  anchors.forEach((expected, i) =>
    expect(
      iso(
        bsToAd({
          year: 2083 + Math.floor(i / 12),
          month: 1 + (i % 12),
          day: 1,
        }),
      ),
    ).toBe(expected),
  );
});

import { observancesFor } from "../src/core";
import { listings } from "../src/data/listings";
it("separates source festivals from government closures", () => {
  let count = 0,
    flags = 0;
  for (const [key, rows] of Object.entries(listings)) {
    const date = fromOrdinal(Number(key));
    const items = observancesFor(date);
    expect(items.length).toBe(rows.length);
    count += rows.length;
    const marked = items.filter((x) => x.isHoliday);
    flags += marked.length;
    if (date.year !== 2083) {
      expect(holidaysFor(date, "calendar").map((x) => x.ne)).toEqual(
        marked.map((x) => x.ne),
      );
      expect(holidaysFor(date, "national")).toEqual([]);
    }
  }
  expect([count, flags]).toEqual([3360, 416]);
  expect(observancesFor({ year: 2083, month: 1, day: 1 })).toContainEqual({
    en: "Mesh Sankranti",
    ne: "मेष सङ्क्रान्ति",
    isHoliday: false,
  });
  expect(observancesFor(minDate)).toEqual([]);
  expect(observancesFor({ year: 2100, month: 1, day: 1 })).toEqual([]);
  expect(iso(bsToAd({ year: 2097, month: 1, day: 1 }))).toBe("2040-04-13");
});

import { gregorianGrid } from "../src/core";
it("places every supported AD date exactly once, in weekday order", () => {
  let n = 0;
  for (let m = 1943 * 12 + 3; m <= 2044 * 12 + 3; m++) {
    const grid = gregorianGrid(Math.floor(m / 12), (m % 12) + 1);
    expect(grid.length % 7).toBe(0);
    grid.forEach((d, i) => {
      if (
        d &&
        (d.weekday !== i % 7 ||
          ordinal(d.bs) !== n++ ||
          d.ad.month !== (m % 12) + 1)
      )
        throw Error("grid " + m);
    });
  }
  expect(n).toBe(totalDays);
  expect(gregorianGrid(2000, 2).filter(Boolean)).toHaveLength(29);
  expect(gregorianGrid(2025, 2).filter(Boolean)).toHaveLength(28);
});

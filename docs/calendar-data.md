# Calendar data for the 2.0.1

## What the dates mean

The calendar represents civil dates. The first supported day is 2000-01-01 BS (1943-04-14 AD). The last is 2100-12-31 BS (2044-04-12 AD). Dates outside the interval fail validation. A lookup for a future year is a projection from the reference calendar and may be revised. Never interpret a valid BS date as proof of a public holiday.

## How the month data was built

We collected BS and Gregorian date pairs from the public [Hamro Patro calendar](https://www.hamropatro.com/calendar/2000/1) through [Chaitra 2100](https://www.hamropatro.com/calendar/2100/12) on 22 December 2026. Each reference URL uses /calendar/{year}/{month}. The views for months 2, 5, 8 and 11 also contain their neighboring months. We retained date facts only. We checked overlapping pairs for agreement and required consecutive civil days, consecutive day numbers within each month, and every month of every year. The conversion code is written here. It does not load a converter package, fetch a service at runtime or read any 2.0.0 month rows.

[month-starts.csv](../data/month-starts.csv) contains the Gregorian date of day one for each BS year and month. The last row supplies only the exclusive end boundary. Each month length is the difference between consecutive starts. Run the following after reviewing any changes to those dates.

```sh
node scripts/months.mjs
pnpm check
pnpm test
pnpm compile
node scripts/platform-data.mjs
```

Review the affected dates across all five implementations. The generator checks the range, the number of months and the length of every month and year. Tests use Gregorian UTC arithmetic separately from the engine and compare every date to its month anchor. These checks catch implementation errors. They cannot establish that the reference itself has no historical or future errors.

## Disputed future boundary

The current [2096](https://www.hamropatro.com/calendar/2096/1?d=2096-1-1) and [2097](https://www.hamropatro.com/calendar/2097/1?d=2097-1-1) Hamro Patro views display 15 April 2039 and 13 April 2040 as the respective New Year dates. This makes 2096 only 364 days long. [Nepali Patro](https://nepalipatro.com.np/en/calendar/bs/2097) instead shows 14 April 2040 for the latter. The development build follows the current Hamro Patro snapshot consistently, without shifting one month in isolation. The generator allows this exception only for this specific pair. Recheck the whole projected period with authoritative editions before using these dates for deadlines.

## Independent checks

For 2083 BS, compare first days with the [national Panchanga](https://giwmscdnone.gov.np/media/pages/files/FORMAT-2083-A_7f75xmb.pdf) and the printed calendar on PDF pages 4–5 of the [agriculture diary](https://baglung.akc.gov.np/sites/default/files/2026-09/agriculture%20diary%202083%20final%202083-05-4%20-%20web_b30dgep.pdf). The diary prints an overlapping Kartik 31 and Mangsir 1 on November 17. The Panchanga, the Gazette's Saturday lists and Hamro Patro agree on Mangsir 1. The tests pin all twelve first Saturdays from page 2 of the Gazette. Other years have not all been checked against separate official editions.

## Holiday coverage

[holidays.ts](../src/data/holidays.ts) is a bilingual, year-specific register of selected observances. It uses the [Ministry of Home Affairs annual notice](https://www.moha.gov.np/page/government-and-public-holidays-in-2083), Nepal Gazette volume 75 issue 67, part 5, pages 2–6, and the [first-quarter decision on Bhadra 23](https://moha.gov.np/assets/2/%E0%A5%A7%E0%A5%AC_%E0%A4%B8%E0%A5%82%E0%A4%9A%E0%A4%A8%E0%A4%BE%E0%A4%95%E0%A5%8B_%E0%A4%B9%E0%A4%95_%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%A5%E0%A4%AE_%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A5%88%E0%A4%AE%E0%A4%BE%E0%A4%B8%E0%A4%BF%E0%A4%95_%E0%A5%A6%E0%A5%AE%E0%A5%A9%E0%A5%AE%E0%A5%AA_updated%281%29.pdf/file#page=89). The Gazette scan itself gives Baisakh 18 and Poush 9 for the full-moon observances. Check the scan when text extraction disagrees.

```ts
import { holidaysFor } from 'np-calendar/core'
const day = { year: 2083, month: 1, day: 18 }
const all = holidaysFor(day)
const national = holidaysFor(day, 'national')
```

Scope filters match exactly. Multiple records may share a day. Labels clarify regional and community restrictions. A missing record means no data for that date. Only 2083 has scoped government records. Weekly rest days, dates awaiting announcements, many local closures and office-specific schedules are excluded. Use app events for local additions. Add each new year's dated decisions separately and verify their weekdays and any subsequent amendments.

## Festival and observance snapshot

On December 22, 2026 we checked 404 public calendar views (months 2, 5, 8 and 11 with their neighbors) against all 36,890 BS dates. The [record table](../src/data/listings.ts) stores dated event names and flags by zero-based day index. We normalized whitespace, collapsed duplicate entries on the same date and translated the single historical entry into English. We did not project festivals into other years.

There are 3,360 entries on 2,031 dates. 416 entries carry a calendar holiday flag. There is one historical entry for 7 Falgun 2007. All other entries are in 2075–2083 BS. No entries were found for 2000–2006, 2008–2074 or 2084–2100. Even the populated years can have gaps. An empty result never guarantees a working day.

Use `observancesFor(date)` to get all listed events, including commemorations. Its isHoliday flag reflects Hamro Patro and makes no claim about legal scope. For 2075–2082, `holidaysFor` returns marked entries with scope `calendar`. For 2083 it keeps the separately curated government register above. To see the source flags in 2083, filter the observances directly.

Native label lookups are observancesFor in Flutter, observances in Kotlin, calendarObservances in Swift and CalendarObservances in C#. Set holidaysOnly to true to filter by the source flag.

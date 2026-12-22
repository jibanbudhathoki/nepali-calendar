## Convert between BS and AD

Bikram Sambat (BS) and Gregorian (AD) dates use one-based month and day fields. A civil date has no time or time zone. Use the core entry point without installing React.

```typescript
import { adToBs, bsToAd, iso, formatBS } from 'np-calendar/core'

const bs = adToBs({ year: 2026, month: 4, day: 14 })
console.log(iso(bs))          // 2083-01-01
console.log(formatBS(bs, 'ne'))
console.log(iso(bsToAd(bs)))  // 2026-04-14
```

## Move between dates

Use calendar arithmetic for month and year boundaries. Month lengths vary by year and can reach 32 days.

```typescript
import { addDays, daysInMonth, iso } from 'np-calendar/core'

const last = { year: 2083, month: 1, day: daysInMonth(2083, 1) }
console.log(iso(addDays(last, 1))) // 2083-02-01
```

## Supported dates

The offline table covers 2000-01-01 to 2100-12-31 BS. Reject dates outside the table before conversion. Round-trip tests check internal consistency across 36,890 days. The table has not been independently verified against every official calendar.

## Mark events

Supply one entry per event, using BS dates. Events at the same date are grouped. Use an optional color to distinguish categories.

```tsx
import { NepaliCalendar } from 'np-calendar/react'

export function Agenda() {
  const date = { year: 2083, month: 1, day: 3 }
  return <NepaliCalendar
    initialMonth={date}
    events={[{ date, title: 'Design review', color: '#7961dd' }]}
    showHolidays
  />
}
```

## Holiday coverage

Use observancesFor to read festivals, commemorations and holidays from Hamro Patro. The snapshot has listings for 2075–2083 BS and one historical entry on 2007-11-07 BS. An empty list means the snapshot has no entry for that date. Dates up to 2100 BS still convert offline.

```typescript
import { observancesFor, holidaysFor } from 'np-calendar/core'

const date = { year: 2083, month: 1, day: 1 }
const labels = observancesFor(date).map(item => item.ne)
const national = holidaysFor(date, 'national')
```

The isHoliday flag comes from the calendar. It does not establish a nationwide closure. In 2083, showHolidays uses selected government notices with scope information. In 2075–2082 it uses calendar flags. Pass additional festival labels as custom events. Dates remain selectable.

## Native lookups

Use observancesFor(date) in Flutter, date.observances() in Kotlin, date.calendarObservances() in Swift or date.CalendarObservances() in C#. These return labels. Use the holidaysOnly option to filter by the calendar flag.

## Disable unavailable dates

Use the bounds for continuous limits and disabledDates for specific exceptions. On the web, load the calendar stylesheet once.

```tsx
import { NepaliCalendar } from 'np-calendar/react'

export function Availability() {
  const first = { year: 2083, month: 1, day: 1 }
  return <NepaliCalendar initialMonth={first} minDate={first}
    disabledDates={[{ ...first, day: 7 }]} />
}
```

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

The included list contains selected Nepal Rastra Bank observances for 2083 BS. Supply additional events for other years and local schedules. Holiday markers do not automatically block selection.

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

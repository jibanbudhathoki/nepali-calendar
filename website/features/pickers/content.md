## Select a range

In a React app, load `np-calendar/styles.css` once. The first selection sets the start, the second sets the end and a third begins another range. Both values use BS fields.

```tsx
import { NepaliDateRangePicker, iso } from 'np-calendar/react'

export function Stay() {
  return <NepaliDateRangePicker onChange={({ start, end }) => {
    if (end) console.log(iso(start), iso(end))
  }} />
}
```

## Select multiple dates

Use the root import instead of the React entry point in a React Native app. Selecting the same day twice removes it.

```tsx
import { NepaliMultiDatePicker, iso } from 'np-calendar/react'

export function Schedule() {
  return <NepaliMultiDatePicker onChange={days => console.log(days.map(iso))} />
}
```

## Choose a year, month and day

The day options follow the chosen month. Manual input accepts both 2083-01-01 and २०८३-०१-०१. Press Enter or leave the input to validate it.

```tsx
import { NepaliDateSelect, NepaliDateInput } from 'np-calendar/react'

export function DateFields() {
  return <>
    <NepaliDateSelect onChange={({ bs }) => console.log(bs)} />
    <NepaliDateInput language="ne" onChange={({ ad }) => console.log(ad)} />
  </>
}
```

## Open a sheet

Use a button to open the sheet. Close it on selection or dismissal. Use `NepaliWeekCalendar` in place of the month grid for a seven-day view.

```tsx
import { useState } from 'react'
import { NepaliCalendarSheet } from 'np-calendar/react'

export function DateSheet() {
  const [open, setOpen] = useState(false)
  return <>
    <button onClick={() => setOpen(true)}>Choose a date</button>
    <NepaliCalendarSheet visible={open} onClose={() => setOpen(false)}
      onDateSelect={({ bs }) => {
        console.log(bs)
        setOpen(false)
      }} />
  </>
}
```

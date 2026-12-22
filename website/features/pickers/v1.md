## Pick a single date

Use the React Native modal for a single date. The callback provides both calendars.

```tsx
import { NepaliDatePicker } from 'np-calendar'

export function Birthday() {
  return <NepaliDatePicker language="ne" onChange={({ bs, ad }) => console.log(bs, ad)} />
}
```

## Pick a range

The first day sets the start. Wait for an end before submitting the range.

```tsx
import { NepaliDateRangePicker } from 'np-calendar'

export function Stay() {
  return <NepaliDateRangePicker onChange={({ start, end }) => {
    if (end) console.log(start, end)
  }} />
}
```

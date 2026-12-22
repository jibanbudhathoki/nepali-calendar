## Add to a React Native app

Install from the root of your React Native project. The base calendar uses the app’s React and React Native dependencies. No external date service is needed.

```bash
npm i np-calendar@VERSION
```

## Render a calendar

Place this component inside a screen. The selection callback includes both Nepali and Gregorian fields. Use language en for Latin digits or ne for Devanagari.

```tsx
import { NepaliCalendar } from 'np-calendar'

export default function BookingCalendar() {
  return (
    <NepaliCalendar
      language="ne"
      theme="system"
      showEnglishDate
      onDateSelect={({ bs, ad }) => console.log(bs, ad)}
    />
  )
}
```

## Handle selection

Store the BS date in state to control the component through `value`. Set `minDate` and `maxDate` for inclusive limits or pass `disabledDates` for exceptions.

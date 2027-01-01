## Install the preview

Run this command in a React Native, Expo, React or Next.js project with Git installed. Commit the resulting lockfile to pin your build.

```bash
npm i github:jibanbudhathoki/nepali-calendar#v2.0.2-development
npm ls np-calendar
```

## Choose AD or BS

Use `NeplaiDatePicker` for BS and `EnglishDatePicker` for AD. Existing `NepaliDatePicker` imports still work. On the web use `np-calendar/react` or `np-calendar/next` and include `np-calendar/styles.css`.

```tsx
import { NeplaiDatePicker, EnglishDatePicker, DatePicker } from 'np-calendar'

export function Dates() {
  return <>
    <NeplaiDatePicker language="ne" presentation="sheet"
      onChange={({bs, ad}) => console.log(bs, ad)} />
    <EnglishDatePicker presentation="modal"
      minDate={{year: 2024, month: 2, day: 29}}
      maxDate={{year: 2030, month: 12, day: 31}}
      onChange={({ad, bs}) => console.log(ad, bs)} />
    <DatePicker calendarType="both" defaultCalendar="ad"
      mode="range" onChange={dates => console.log(dates.map(d => d.ad))} />
  </>
}
```

## Selection and limits

Single selection returns one pair. Range selection returns one item followed by two sorted endpoints. Multiple selection toggles each day. Use `mode="multiple"` and Done to close. Callbacks run on every tap.

For `EnglishDatePicker` or `calendarType="ad"` pass AD fields for values, events, initial month, disabled dates and limits. BS and dual pickers always accept BS fields, even when AD is visible. Use one-based months. The supported interval is 1943-04-14 through 2044-04-12 AD.

## Customize the picker

Use `presentation` with `inline`, `sheet` or `modal`. Set `theme`, `colors` and `renderDay` for custom cells. Tap the month title to choose a year and month. Language changes labels independently of the calendar.

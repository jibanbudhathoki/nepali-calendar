# Nepali Calendar · नेपाली पात्रो

Offline Bikram Sambat calendars for Flutter, React, Next.js, React Native, Expo, Kotlin, SwiftUI and Blazor, with a framework-independent date engine. All UI entry points support English and Nepali, Devanagari numerals, Gregorian day labels, dark mode, events, partial holiday coverage and custom cells.

[Guides](https://jibanbudhathoki.github.io/nepali-calendar/guides/) · [Playground](https://jibanbudhathoki.github.io/nepali-calendar/playground/) · [React and Next.js examples](example/web) · [Mobile example](example/App.tsx) · [Changelog](CHANGELOG.md)

**2.0.2** adds Gregorian and switchable BS/AD pickers with offline conversion through 2100 BS. The [event register](docs/calendar-data.md) has partial coverage. Check stored dates when upgrading.

## Install from npm

For React Native, Expo, React or Next.js, run this in your project directory.

```bash
npm i np-calendar
```

A fresh install gets the [latest npm release](https://www.npmjs.com/package/np-calendar), currently [v2.0.2](https://github.com/jibanbudhathoki/nepali-calendar/releases/tag/v2.0.2). Check your installed version with `npm ls np-calendar`.

- Upgrade an existing project with `npm i np-calendar@latest`.
- Pin this release with `npm i --save-exact np-calendar@2.0.2` and commit your lockfile.
- To install from GitHub with Git installed, run `npm i github:jibanbudhathoki/nepali-calendar#v2.0.2`.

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

## Switch between AD and BS in React Native

Run `npm i np-calendar` in your React Native or Expo project. Save the example below as `BookingDate.tsx` and render `<BookingDate />` in your screen. It uses the root import and needs no web stylesheet.

```tsx
import { useState } from 'react'
import { Pressable, Text, View } from 'react-native'
import {
  NepaliCalendar, useDatePicker, formatBS, iso, type CalendarDate,
} from 'np-calendar'

const accent = '#135D52'

export default function BookingDate() {
  const [date, setDate] = useState<CalendarDate | null>(null)
  const { view, setTab, open, setOpen, calendar, label } = useDatePicker({
    calendarType: 'both',
    defaultCalendar: 'bs',
    value: date?.bs ?? null,
    onChange: setDate,
    placeholder: 'Choose a date',
    theme: 'light',
    colors: { accent, onAccent: '#FFFFFF' },
  })

  return (
    <View style={{ padding: 16, gap: 12, backgroundColor: '#FFFFFF' }}>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {(['bs', 'ad'] as const).map(tab => (
          <Pressable
            key={tab}
            accessibilityRole="button"
            accessibilityState={{ selected: view === tab }}
            onPress={() => setTab(tab)}
            style={{
              flex: 1, padding: 14, borderRadius: 12, alignItems: 'center',
              backgroundColor: view === tab ? accent : '#E7F3EF',
            }}
          >
            <Text style={{ color: view === tab ? '#FFFFFF' : accent }}>
              {tab === 'bs' ? 'BS · विक्रम संवत्' : 'AD · Gregorian'}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(!open)}
        style={{ padding: 14, borderRadius: 12, borderWidth: 1, borderColor: accent }}
      >
        <Text style={{ color: accent }}>{label} {open ? '▴' : '▾'}</Text>
      </Pressable>

      {open && (
        <NepaliCalendar
          {...calendar}
          renderDay={({ date: day, isSelected, isToday }) => (
            <Text style={{
              color: isSelected ? '#FFFFFF' : '#18352F',
              fontWeight: isToday || isSelected ? '800' : '400',
            }}>
              {day[view].day}
            </Text>
          )}
        />
      )}

      {date && (
        <Text style={{ color: '#18352F' }}>
          {formatBS(date.bs, 'ne')} BS · {iso(date.ad)} AD
        </Text>
      )}
    </View>
  )
}
```

Choose a day, then tap AD or BS. The field changes format and the same day stays selected. For example, 1 Baisakh 2083 BS is April 14, 2026 AD. Tap the field to reopen the grid. Tap the month heading to jump to a year and month.

Keep one `CalendarDate` in state. In dual mode, pass `date?.bs` to `value` even when AD is visible. Use `setTab` to change the calendar and `day[view].day` to draw the correct number. The grid handles taps and disabled days. Change `accent` and the styles to match your app.

To save the date, send `iso(date.ad)` to your API once a date is selected. To start with a saved AD date, initialize state with `describeDate(adToBs({ year: 2026, month: 4, day: 14 }))`. Import both helpers from `np-calendar`.

## Use two separate picker fields

If your form needs two fields, share the same state between them. Give `NeplaiDatePicker` the BS value and `EnglishDatePicker` the AD value. Changing either updates both. This example uses a bottom sheet for BS and a modal for AD.

```tsx
import { useState } from 'react'
import { View } from 'react-native'
import { NeplaiDatePicker, EnglishDatePicker, type CalendarDate } from 'np-calendar'

export function LinkedDates() {
  const [date, setDate] = useState<CalendarDate | null>(null)
  return (
    <View style={{ gap: 12 }}>
      <NeplaiDatePicker
        placeholder="Select BS date"
        presentation="sheet"
        value={date?.bs ?? null}
        onChange={setDate}
      />
      <EnglishDatePicker
        placeholder="Select AD date"
        presentation="modal"
        value={date?.ad ?? null}
        onChange={setDate}
      />
    </View>
  )
}
```

## Selection and limits

Single selection returns one pair. Range selection returns one item followed by two sorted endpoints. Multiple selection toggles each day. Use `mode="multiple"` and Done to close. Callbacks run on every tap.

For `EnglishDatePicker` or `calendarType="ad"` pass AD fields for values, events, initial month, disabled dates and limits. BS and dual pickers always accept BS fields, even when AD is visible. Use one-based months. The supported interval is 1943-04-14 through 2044-04-12 AD.

## Customize the picker

Use `presentation` with `inline`, `sheet` or `modal`. Set `theme`, `colors` and `renderDay` for custom cells. Tap the month title to choose a year and month. Language changes labels independently of the calendar.

See [the platform examples](website/features/preview) for Flutter, SwiftUI, Kotlin and Blazor. Native selections use a BsDate with its AD equivalent.

## Version history and migration

- `npm i np-calendar@1.0.0` installs the original React Native and Expo components and date engine.
- `npm i np-calendar@2.0.0` adds React and Next.js support and includes the platform sources.
- `npm i np-calendar@2.0.1` extends offline conversion through 2100 BS and adds dated observances.
- `npm i np-calendar@2.0.2` adds Gregorian date pickers and switching between AD and BS without losing your selection.

When migrating from the scoped package or GitHub alias, update imports to `np-calendar` and its subpaths. Remove the old dependency after migrating. The GitHub release includes the platform packages and installation guides below.

## Platform packages · v2.0.2

[Flutter guide](flutter/README.md) · [Kotlin AAR](android/README.md) · [Swift Package](ios/README.md) · [C# and Blazor](dotnet/README.md) · [Release downloads](https://github.com/jibanbudhathoki/nepali-calendar/releases/tag/v2.0.2)

In a Flutter app, add this dependency to pubspec.yaml and run `flutter pub get`.

```yaml
dependencies:
  nepali_calendar:
    git:
      url: https://github.com/jibanbudhathoki/nepali-calendar.git
      ref: v2.0.2
      path: flutter
```

Use `import 'package:nepali_calendar/nepali_calendar.dart';` and see the [example](flutter/example/lib/main.dart). The platform packages ship through GitHub.

## JavaScript entry points

Node 18+ supports the compiled date engine via ESM and CommonJS. Frameworks may require newer Node versions.

| Target | Import from |
| --- | --- |
| React Native and Expo | `np-calendar` |
| React and Vite | `np-calendar/react` |
| Next.js App Router | `np-calendar/next` |
| Node, server components and date math | `np-calendar/core` |
| Optional mobile animations | `np-calendar/animated` |

## Year, month and day

Use `<NepaliDateSelect language="ne" onChange={({ bs, ad }) => console.log(bs, ad)} />` for three native lists or web dropdowns. Choosing a year or month updates the available days. Choosing a day commits the selection. Supply `value` and update it on change for controlled use.

For a fully custom picker, use [useNepaliDatePicker](https://jibanbudhathoki.github.io/nepali-calendar/custom-ui/) and render your own controls with `fields`, `labels` and `choose(part, value)`.

## React and Next.js

Use React 19 and React DOM 19. Import the stylesheet once in your React entry file or Next.js root layout.

```tsx
import 'np-calendar/styles.css';
```

For React, use the calendar directly.

```tsx
import { NepaliCalendar } from 'np-calendar/react';

export default function App() {
  return (
    <NepaliCalendar
      language="ne"
      showHolidays
      onDateSelect={({ bs, ad }) => console.log(bs, ad)}
    />
  );
}
```

In Next.js, put state and callbacks in a client component.

```tsx
'use client';

import { useState } from 'react';
import { NepaliDateRangePicker, type DateRange } from 'np-calendar/next';

export default function LeaveDates() {
  const [range, setRange] = useState<DateRange | null>(null);
  return (
    <NepaliDateRangePicker
      value={range}
      onChange={setRange}
      initialMonth={{ year: 2083, month: 1, day: 1 }}
      showHolidays
    />
  );
}
```

A Next.js server component can render the calendar with serializable props. Provide an explicit BS date via `initialMonth` or a nonempty selection to get date cells in the server HTML. Without a date the component waits for hydration to choose the current Kathmandu month, so cached pages cannot show an old month. Use `/core` for conversion in server code. See the [server example](example/web/app/server/page.tsx).

The web calendar supports swipes without native dependencies. Wrap it in `<SwipeProvider enabled={false}>` from the web entry point to disable swipe navigation. Use arrow keys to move between selectable days, Enter or Space to select, and Escape to dismiss a picker or sheet. CSS honors reduced motion. The sheet uses the browser's native modal dialog.

## Mobile and shared components

Use the root import for React Native and Expo. In the examples below, change the import to `/react` or `/next` for the web. Keep the `/core` import unchanged. The optional Reanimated setup applies only to mobile.

| Component | Usage |
| --- | --- |
| NepaliMultiDatePicker | Tap to toggle individual days. Controlled value is an array of BS dates. onChange returns sorted BS dates. |
| NepaliWeekCalendar | Sunday-first 7-day view with previous and next week controls. Same onDateSelect callback as NepaliCalendar. |
| NepaliDateInput | Enter 2083-01-01 or २०८३/०१/०१. Validation runs on end editing. onChange receives a CalendarDate. Use onClear for blank input. |
| NepaliCalendarSheet | Supply visible and onClose. Selecting a day calls onDateSelect and closes the sheet. |

```tsx
import { NepaliMultiDatePicker } from 'np-calendar';

export default function LeavePlanner() {
  return (
    <NepaliMultiDatePicker
      language="ne"
      showHolidays
      events={[{ date: { year: 2083, month: 1, day: 1 }, title: 'Team lunch', color: '#09705C' }]}
      onChange={dates => console.log(dates)}
    />
  );
}
```

Each day displays up to three dots. All labels are listed below the grid and provided in the day accessibility label. Custom renderDay receives events. Use `observancesFor(date)` from `np-calendar/core` for the 3,360 dated listings in 2075–2083 BS and one historical date in 2007 BS (included in the total). Each record has en, ne and isHoliday. The flag does not establish a national holiday. The showHolidays prop uses calendar holiday flags for 2075–2082 and selected government notices for 2083. Use `holidaysFor(date, 'national')` for the national subset in 2083. Missing data does not mean a working day. Dates remain selectable.

### Optional horizontal swipes

Install matching native dependencies in a New Architecture Expo app with `npx expo install react-native-reanimated react-native-worklets`. For bare React Native, configure Reanimated 4 and Worklets per their installation guide. Rebuild the native app if needed.

```tsx
import { SwipeProvider } from 'np-calendar/animated';
import { NepaliWeekCalendar } from 'np-calendar';

export default function Schedule() {
  return <SwipeProvider><NepaliWeekCalendar showHolidays /></SwipeProvider>;
}
```

Swipe left or right by at least 48 points to navigate. Reduced motion disables translation. The main and core entry points have no dependency on Reanimated.

## Select a day

```tsx
import { NepaliCalendar } from 'np-calendar';

export default function App() {
  return (
    <NepaliCalendar
      language="ne"
      theme="system"
      showEnglishDate
      colors={{ accent: '#176052', onAccent: '#fff' }}
      onDateSelect={({ bs, ad, weekday }) => console.log(bs, ad, weekday)}
    />
  );
}
```

Tap the title to jump to a year and month. The arrows change months. Today returns to the current month in Nepal without changing the selection.

## Pick a date or range

```tsx
import { View } from 'react-native';
import { NepaliDatePicker, NepaliDateRangePicker } from 'np-calendar';

export function Booking() {
  return (
    <View>
      <NepaliDatePicker
        placeholder="Arrival"
        onChange={({ bs, ad }) => console.log(bs, ad)}
      />
      <NepaliDateRangePicker
        minDate={{ year: 2083, month: 1, day: 1 }}
        onChange={({ start, end }) => {
          if (end) console.log(start, end);
        }}
      />
    </View>
  );
}
```

First tap selects a start, second tap orders the endpoints, third tap starts again. Disabled days cannot be endpoints but may occur inside the interval. Validate the entire range in your own booking logic when necessary.

| Property | Behavior |
| --- | --- |
| value | Omit for internal selection. Supply a BS date or null for controlled selection. Range picker takes { start, end? } or null. |
| initialMonth | BS date used at mount. Defaults to the selection or today. |
| minDate, maxDate | Inclusive BS limits. |
| disabledDates, isDateDisabled | BS date array or predicate receiving a CalendarDate. |
| language, theme | en or ne, and system, light or dark. |
| colors | Override surface, ink, soft, accent, onAccent, weekend or range. |
| showEnglishDate, highlightSaturday | Both default to true. |
| renderDay | Return custom content inside the library button. Receives date, isSelected, isToday, inRange and disabled. |
| onMonthChange | Receives the first BS date of the visible month after navigation. |

For a completely custom view use `useNepaliCalendar({ initialMonth, minDate, maxDate })`. It returns year, month, days (including null padding), now, canPrevious, canNext, previousMonth, nextMonth, goTo, goToToday and inBounds. Keep selection in your own component.

## Calendar math

```ts
import { adToBs, bsToAd, formatBS, iso, addDays } from 'np-calendar/core';

const bs = adToBs({ year: 2026, month: 12, day: 21 });
console.log(iso(bs));                 // 2083-09-06
console.log(formatBS(bs, 'ne'));      // ६ पुस २०८३
console.log(iso(bsToAd(addDays(bs, 1)))); // 2026-12-22
```

Months and days are one-based. Weekdays run from Sunday (0) to Saturday (6). Plain dates have no time zone. Only today() interprets a timestamp in Nepal time. addMonths clamps the day to the last day of shorter months. differenceInDays(a, b) returns a minus b. Invalid dates and conversions beyond the supported interval throw RangeError. Use isValidBS before converting user input.

## Coverage and sources

2.0.2 covers 2000-01-01 through 2100-12-31 BS (1943-04-14 through 2044-04-12 AD). We computed the 1,212 month lengths from Gregorian first-day observations on Hamro Patro. The new engine converts all 36,890 dates offline. See [data sources, checks and limitations](docs/calendar-data.md).

**Projection warning.** The 2096–2097 New Year boundary differs between reference calendars. This build matches Hamro Patro, including its 364-day projection for 2096. Round trips cannot establish historical accuracy. Future month lengths may change. Check applicable dates against [published Panchanga](https://www.npns.gov.np/) before relying on them for deadlines.

## Run the example

From the repository root, with Node 22 or 24 and pnpm 10 installed, run

```sh
pnpm install --frozen-lockfile
pnpm compile
cd example
npm install --install-links
npx expo start
```

Use a compatible Expo client or development build. See [CONTRIBUTING.md](CONTRIBUTING.md) for tests, release checks and data corrections.

MIT © 2026 Jiban Budhathoki. See LICENSE and NOTICE.

## Platform support

- **Web** · React and Next.js
- **Mobile** · React Native, Expo and Flutter
- **Native** · Android (Kotlin, API 26+) and iOS (SwiftUI, iOS 16+)
- **.NET** · C# and Blazor on .NET 8
- **Date engine** · JavaScript and TypeScript, including Node.js 18+

[Platform guides](https://jibanbudhathoki.github.io/nepali-calendar/v2.0.2/guides/) · [Previous version](https://jibanbudhathoki.github.io/nepali-calendar/v2.0.1/guides/) · [Contributing](CONTRIBUTING.md)

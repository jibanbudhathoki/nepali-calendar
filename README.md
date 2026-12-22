# Nepali Calendar · नेपाली पात्रो

Offline Bikram Sambat calendars for Flutter, React, Next.js, React Native, Expo, Kotlin, SwiftUI and Blazor, with a framework-independent date engine. All UI entry points support English and Nepali, Devanagari numerals, Gregorian day labels, dark mode, events, selected 2083 BS holidays and custom cells.

[React playground](https://jibanbudhathoki.github.io/nepali-calendar/playground/) · [React and Next.js examples](example/web) · [Mobile example](example/App.tsx) · [Changelog](CHANGELOG.md)

## Platform packages · v3.0.0

[Flutter guide](flutter/README.md) · [Kotlin AAR](android/README.md) · [Swift Package](ios/README.md) · [C# and Blazor](dotnet/README.md) · [Release downloads](https://github.com/jibanbudhathoki/nepali-calendar/releases/tag/v3.0.0)

In a Flutter app, add this dependency to pubspec.yaml and run `flutter pub get`.

```yaml
dependencies:
  nepali_calendar:
    git:
      url: https://github.com/jibanbudhathoki/nepali-calendar.git
      ref: v3.0.0
      path: flutter
```

Use `import 'package:nepali_calendar/nepali_calendar.dart';` and see the [example](flutter/example/lib/main.dart). The platform packages ship through GitHub. Existing JavaScript consumers can continue using v2.0.3.

## Install JavaScript 2.0.3 from GitHub

Install Git, then run this inside your application.

```sh
npm i nepali-calendar@github:jibanbudhathoki/nepali-calendar#v2.0.3
```

This command sets the local import name to `nepali-calendar`. **Plain `npm i nepali-calendar` installs another project.** The repository examples use the scoped package name because they load a local build. Node 18+ supports the compiled date engine via ESM and CommonJS. Frameworks may require newer Node versions.

Version 2.0.3 is a GitHub-only release. The [npm registry](https://www.npmjs.com/package/@jibanbudhathoki/nepali-calendar) still distributes 0.2.0 for React Native, Expo and date math. Installing the registry version does not include the web entry points.

| Target | Import from |
| --- | --- |
| React Native and Expo | `nepali-calendar` |
| React and Vite | `nepali-calendar/react` |
| Next.js App Router | `nepali-calendar/next` |
| Node, server components and date math | `nepali-calendar/core` |
| Optional mobile animations | `nepali-calendar/animated` |

## Year, month and day

Use `<NepaliDateSelect language="ne" onChange={({ bs, ad }) => console.log(bs, ad)} />` for three native lists or web dropdowns. Choosing a year or month updates the available days. Choosing a day commits the selection. Supply `value` and update it on change for controlled use.

For a fully custom picker, use [useNepaliDatePicker](https://jibanbudhathoki.github.io/nepali-calendar/custom-ui/) and render your own controls with `fields`, `labels` and `choose(part, value)`.

## React and Next.js

Use React 19 and React DOM 19. Import the stylesheet once in your React entry file or Next.js root layout.

```tsx
import 'nepali-calendar/styles.css';
```

For React, use the calendar directly.

```tsx
import { NepaliCalendar } from 'nepali-calendar/react';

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
import { NepaliDateRangePicker, type DateRange } from 'nepali-calendar/next';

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
import { NepaliMultiDatePicker } from 'nepali-calendar';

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

Each day displays up to three dots. All labels are listed below the grid and provided in the day accessibility label. Custom renderDay receives events. showHolidays includes selected fixed-date observances for 2083 BS from the [Nepal Rastra Bank calendar](https://www.nrb.org.np/contents/uploads/2026/03/Holiday-List-2083-English.pdf). Regional and community observances are included. It is not a nationwide closure list. Other years, dates pending announcements, and lunar calculations are excluded. Dates remain selectable.

### Optional horizontal swipes

Install matching native dependencies in a New Architecture Expo app with `npx expo install react-native-reanimated react-native-worklets`. For bare React Native, configure Reanimated 4 and Worklets per their installation guide. Rebuild the native app if needed.

```tsx
import { SwipeProvider } from 'nepali-calendar/animated';
import { NepaliWeekCalendar } from 'nepali-calendar';

export default function Schedule() {
  return <SwipeProvider><NepaliWeekCalendar showHolidays /></SwipeProvider>;
}
```

Swipe left or right by at least 48 points to navigate. Reduced motion disables translation. The main and core entry points have no dependency on Reanimated.

## Select a day

```tsx
import { NepaliCalendar } from 'nepali-calendar';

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
import { NepaliDatePicker, NepaliDateRangePicker } from 'nepali-calendar';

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
import { adToBs, bsToAd, formatBS, iso, addDays } from 'nepali-calendar/core';

const bs = adToBs({ year: 2026, month: 12, day: 21 });
console.log(iso(bs));                 // 2083-09-06
console.log(formatBS(bs, 'ne'));      // ६ पुस २०८३
console.log(iso(bsToAd(addDays(bs, 1)))); // 2026-12-22
```

Months and days are one-based. Weekdays run from Sunday (0) to Saturday (6). Plain dates have no time zone. Only today() interprets a timestamp in Nepal time. addMonths clamps the day to the last day of shorter months. differenceInDays(a, b) returns a minus b. Invalid dates and conversions beyond the supported interval throw RangeError. Use isValidBS before converting user input.

## Coverage and sources

The table covers 2000-01-01 through 2090-12-30 BS (1943-04-14 through 2034-04-13 AD). Month lengths are adapted from [nepali-date-converter 3.4.2](https://www.npmjs.com/package/nepali-date-converter/v/3.4.2), MIT, Subesh Bhandari. See NOTICE. Tests check all 33,238 round trips and 1,092 month grids. Selected dates are cross-checked against [Hamro Patro](https://www.hamropatro.com/calendar/2083/9?d=2083-9-6) and the [2083 month table](https://englishnepalidate.com/calendar/2083/).

This is a community dataset. Round trips cannot establish historical accuracy. Future month lengths may change. Check applicable dates against [published Panchanga](https://www.npns.gov.np/) before relying on them for deadlines.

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

## Platform support roadmap

| Platform | Language | Phase | Current support |
| --- | --- | --- | --- |
| React Native | TypeScript | 1 | Calendar and pickers for Android and iOS |
| Expo | TypeScript | 1 | Example app and Android and iOS bundle checks |
| JavaScript | TypeScript compiled to JavaScript | 1 | Framework-independent math and formatting through `/core` |
| React.js | TypeScript | 2 | DOM components and Vite example |
| Next.js | TypeScript | 2 | App Router, client components and server-rendered markup |
| Flutter | Dart | 3 | Material calendar, pickers, shared controller and custom cells |
| Native Android | Kotlin | 4 | Native view and dialog, Android 26+ |
| Native iOS | Swift | 4 | SwiftUI calendar and sheet, iOS 16+ |
| .NET | C# | 5 | .NET 8 date engine and Blazor Web App picker |

The React and Next.js entry points share a DOM implementation. Neither imports React Native or Reanimated.

See the [source guide](CONTRIBUTING.md) and [changelog](CHANGELOG.md).

# Nepali Calendar · नेपाली पात्रो

Offline Bikram Sambat calendar, date picker and range picker for React Native and Expo. English and Nepali labels, Devanagari digits, secondary Gregorian days, Saturday highlights and light/dark themes. The standalone conversion module works without React.

## Install

In a React Native or Expo project, install [the npm package](https://www.npmjs.com/package/@jibanbudhathoki/nepali-calendar).

```sh
npm install @jibanbudhathoki/nepali-calendar@0.2.0
```

To install directly from GitHub with the same import name, use the named Git dependency below.

```sh
npm install @jibanbudhathoki/nepali-calendar@github:jibanbudhathoki/nepali-calendar#v0.2.0
```

The original GitHub tags v0.1.0 and v0.2.0 use the earlier name `@jiban/nepali-calendar` when installed without an alias. Existing projects pinned to those tags can keep that import. When switching to npm, replace the import prefix with `@jibanbudhathoki/nepali-calendar`, including subpaths.

The base library works offline and ships compiled files and TypeScript declarations. The example targets React 19.1, React Native 0.81.5 and Expo SDK 54. Use a runtime with Intl support for Asia/Kathmandu.

[Interactive documentation and playground](https://jibanbudhathoki.github.io/nepali-calendar/) · [Expo example](example/App.tsx)

## New in 0.2.0

All components below come from `@jibanbudhathoki/nepali-calendar` except the opt-in swipe provider.

| Component | Usage |
| --- | --- |
| NepaliMultiDatePicker | Tap to toggle individual days. Controlled value is an array of BS dates. onChange returns sorted BS dates. |
| NepaliWeekCalendar | Sunday-first 7-day view with previous and next week controls. Same onDateSelect callback as NepaliCalendar. |
| NepaliDateInput | Enter 2083-01-01 or २०८३/०१/०१. Validation runs on end editing. onChange receives a CalendarDate. Use onClear for blank input. |
| NepaliCalendarSheet | Supply visible and onClose. Selecting a day calls onDateSelect and closes the sheet. |

```tsx
import { NepaliMultiDatePicker } from '@jibanbudhathoki/nepali-calendar';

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
import { SwipeProvider } from '@jibanbudhathoki/nepali-calendar/animated';
import { NepaliWeekCalendar } from '@jibanbudhathoki/nepali-calendar';

export default function Schedule() {
  return <SwipeProvider><NepaliWeekCalendar showHolidays /></SwipeProvider>;
}
```

Swipe left or right by at least 48 points to navigate. Reduced motion disables translation. The main and core entry points have no dependency on Reanimated.

## Select a day

```tsx
import { NepaliCalendar } from '@jibanbudhathoki/nepali-calendar';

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
import { NepaliDatePicker, NepaliDateRangePicker } from '@jibanbudhathoki/nepali-calendar';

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
import { adToBs, bsToAd, formatBS, iso, addDays } from '@jibanbudhathoki/nepali-calendar/core';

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
| React.js | TypeScript | 2 | Planned web components |
| Next.js | TypeScript | 2 | Planned Next.js integration |
| Flutter | Dart | 3 | Planned |
| Native Android | Kotlin | 4 | Planned |
| Native iOS | Swift | 4 | Planned |
| .NET | C# | 5 | Planned |

Web projects can already import `@jibanbudhathoki/nepali-calendar/core` for date math. The interactive site uses that module with browser DOM controls. The mobile components require React Native.

See the [source guide](CONTRIBUTING.md) and [changelog](CHANGELOG.md).

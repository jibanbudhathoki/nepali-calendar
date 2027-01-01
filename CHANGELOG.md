# Changelog

## 2.0.2 (development)

- Added Gregorian grids and switchable AD and BS views. Added EnglishDatePicker and NeplaiDatePicker while preserving NepaliDatePicker.
- Added single, range and multiple selection in inline, sheet and modal layouts for React Native and web.
- Added bilingual preview guides and leap-day and boundary checks.

## 2.0.1

- Added observancesFor and native equivalents with 3,360 dated entries. Coverage is partial.

- Rebuilt the offline engine with civil Gregorian arithmetic and a direct BS day index.
- Extended date selection through 2100 BS across platforms. Rebuilt the month table from dated observations. Verify stored conversions before migrating.
- Added scoped bilingual holiday lookups and overlapping observances for 2083 BS. See [coverage and sources](docs/calendar-data.md).

## 2.0.0

Install with `npm i np-calendar`. Flutter and Swift Package Manager use the Git tag `v2.0.0`. The previous mobile-only snapshot is still available at `v0.2.0`. Existing Flutter and Swift projects pinned to the historical platform tag can keep that pin.

### Platform packages

- Added the Flutter library, controller, custom day and trigger builders, Material pickers, weekly grid and example.
- Added Kotlin Android views, SwiftUI via SwiftPM and .NET 8 with a Blazor picker.
- Shared month data, English and Nepali labels and selected 2083 holidays across platforms.
- Added platform builds, full-range date tests, Git dependency tests and installation guides.

### Web and custom controls

- Added independent year, month and day selection plus a headless hook for custom controls.
- Added Node 18 support for the compiled engine, including CommonJS.
- Added multi-page documentation, persistent light and dark themes, metadata and a sitemap.
- Added React and Next.js entry points, scoped styles, keyboard navigation, pointer swipes, accessible dialogs and server-rendered calendars with an explicit initial date.
- Shared selection, event display, validation and input logic between mobile and web.
- Added a Vite playground, a Next.js App Router example and Chromium integration tests.

### Architecture

- Split the TypeScript core into converters, validators, formatters, arithmetic and grid construction.
- Separated the calendar and picker components. Month and year controls remain part of the calendar header.
- Moved calendar data, locale labels, shared types, numeral helpers and color palettes into dedicated modules.
- Added a clean, unauthenticated npm installation check and documented the platform roadmap.

### Mobile

- Added weekly navigation, multi-date selection, manual BS date input and a bottom sheet.
- Added custom event markers, selected 2083 BS holidays, optional Reanimated swipes and an interactive documentation site.

## 1.0.0

- Introduced offline BS and AD conversion, date arithmetic, a monthly calendar, single-date and range pickers, English and Nepali labels, and an Expo example.

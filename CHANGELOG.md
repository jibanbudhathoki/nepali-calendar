# Changelog

## npm · np-calendar

- **2.0.0** adds React and Next.js entry points and bundles the platform sources from GitHub v3.0.0.
- **1.0.0** includes the original React Native, Expo and standalone conversion APIs.

The GitHub releases below retain their original tags.

## 3.0.0 · Platform packages · GitHub only

- Added the Flutter library, controller, custom day and trigger builders, Material pickers, weekly grid and example.
- Added Kotlin Android views, SwiftUI via SwiftPM and .NET 8 with a Blazor picker.
- Shared month data, English and Nepali labels and selected 2083 holidays across platforms.
- Added platform builds, full-range date tests, Git dependency tests and installation guides. The JavaScript package remains at 2.0.3.

## 2.0.3 · Phase 2 · GitHub only

- Added independent year, month and day selection plus a headless hook for custom controls.
- Added Node 18 support for the compiled engine, including CommonJS.
- Added multi-page documentation, persistent light and dark themes, metadata and a sitemap.
- Renumbered the first two GitHub milestones as 1.0.0 and 2.0.0. Original tags and npm versions remain available.

- Added React and Next.js entry points, scoped styles, keyboard navigation, pointer swipes, accessible dialogs and server-rendered calendars with an explicit initial date.
- Shared selection, event display, validation and input logic between mobile and web.
- Added a Vite playground, a Next.js App Router example and Chromium integration tests.

### Phase 1 maintenance after 2.0.0

- Split the TypeScript core into converters, validators, formatters, arithmetic and grid construction.
- Separated the calendar and picker components. Month and year controls remain part of the calendar header.
- Moved calendar data, locale labels, shared types, numeral helpers and color palettes into dedicated modules.
- Added a clean, unauthenticated npm installation check and documented the platform roadmap.

## 2.0.0 (original tag v0.2.0)

- Added weekly navigation, multi-date selection, manual BS date input and a bottom sheet.
- Added custom event markers, selected 2083 BS holidays, optional Reanimated swipes and an interactive documentation site.
- Published the npm package under `@jibanbudhathoki/nepali-calendar`. The original GitHub tags retain the earlier package name.

## 1.0.0 (original tag v0.1.0)

- Introduced offline BS and AD conversion, date arithmetic, a monthly calendar, single-date and range pickers, English and Nepali labels, and an Expo example.

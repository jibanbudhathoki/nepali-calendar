# Contributing

Use Node 22 or 24, Git and pnpm 10.34.10. Install with `pnpm install --frozen-lockfile`. Run `pnpm check`, `pnpm test`, and `pnpm compile`. Commit the generated dist directory together with any source changes. Use `bash scripts/test-install.sh` to install the latest local commit into a fresh consumer with scripts disabled.

Keep civil-date logic independent of React in src/core. Components and navigation hooks live under src/components and src/hooks. Run the Expo example on both platforms when changing UI. Check Nepali font rendering, large text sizes, dark mode and screen reader labels.

For a date correction, include the exact BS and AD dates, a reliable published source, and a failing reference test. Review every later month affected by a changed month length. Keep source attribution and licensing intact.

For releases, update package.json and README installation instructions, rerun all checks and tag the tested commit. Verify installation by tag in a clean Expo project. Never move an existing published tag.

## Source guide

| Location | Responsibility |
| --- | --- |
| `src/core/converters` | Convert between BS, AD and ordinal days. Resolve today in Nepal. |
| `src/core/validators` | Validate month lengths and parse BS input. |
| `src/core/formatters` | Format ISO and localized BS labels. |
| `src/core/arithmetic` | Add days or months and find date differences. |
| `src/core/grid.ts` | Build week and month layouts. |
| `src/components/Calendar` | Render the calendar, week view, sheet, events and swipe context. |
| `src/components/DatePicker` | Handle single and multiple selections and typed dates. |
| `src/components/DateRangePicker` | Order start and end dates. |
| `src/components/MonthPicker`, `src/components/YearPicker` | Render the two controls used by the calendar header. |
| `src/hooks`, `src/themes` | Manage navigation, color selection and palettes. |
| `src/locales`, `src/data` | Store translated labels, month lengths and holiday observations. |
| `src/types`, `src/utils` | Share date and picker types and convert numeral systems. |

Keep the package entry points in `src/index.ts`, `src/core/index.ts` and `src/animated.tsx`. Run `pnpm compile` to regenerate `dist`. Commit those outputs with the source. The Expo app is in `example`. Automated checks live in `tests` and `.github/workflows`.

## Web and Node 18

The compiled library supports Node 18. Use Node 22 for repository tooling. After compiling, run `npm ci` in `example/web` to get a fresh copy of the local package. Run `npm run check` and `npm run build` there on Node 18.20.8. With Node 22 run `npx playwright install chromium` and `npm test` there.

## Next.js documentation

Run these commands with Node 22 from the repository root.

```sh
cd website
npm ci
npm run dev
```

Open http://localhost:3000/nepali-calendar/. Edit each guide in `website/features/<page>/content.md` and its optional `v1.md` override. Page-specific React views live in those same folders. The Next.js Pages Router resolves versioned URLs in `website/pages`. Shared layout components live in `website/components/layout`. Use Tailwind CSS utilities for layout and the theme variables in `website/styles` for appearance. Edit native examples in the Flutter, Android, iOS and .NET READMEs. The route list and version switcher use `website/lib/routes.js`. The unversioned URLs follow the current documentation. Maintain the original imports and feature set in the v1 guides when editing shared pages.

Run `npm run build` to export static pages and validate links. Run `CHROMIUM_PATH="/path/to/chrome" npm test` with Python 3 and Chrome installed. GitHub Actions tests the exported site before deploying `website/out` to Pages from master. Keep the Pages source set to GitHub Actions and leave generated assets out of Git.

## Platform packages

Edit the month anchors in data/month-starts.csv and run `node scripts/months.mjs`. See [data review](docs/calendar-data.md) before changing an anchor or holiday. After compiling TypeScript, regenerate the Dart, Kotlin, Swift and C# constants with `node scripts/platform-data.mjs`. Update each platform README and rebuild the website to verify its examples. Keep MIT attribution with distributed copies.

Run Flutter tests from flutter, Gradle tests from android, Swift tests from the repository root and `dotnet run --project dotnet/Tests` from the root. The Platform packages workflow also installs the Flutter package by commit in a new consumer, builds an Android AAR and an iOS Simulator target, and packs the local .NET archive. Install examples are in the platform guides.

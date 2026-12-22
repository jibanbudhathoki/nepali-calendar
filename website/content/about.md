## Who built Nepali Calendar

Jiban built Nepali Calendar after seeing developers face the same problem across mobile apps. People wanted to choose dates in Bikram Sambat (BS), but the apps expected Gregorian dates (AD). Each team had to build its own picker and check the conversion rules.

Take a booking for १ वैशाख २०८३. A customer can select that date in Nepali, and the app can save 2026-04-14. The customer never has to look up the equivalent date.

## What you can build

The project started with React Native, Expo and a standalone JavaScript date library. Version 2.0.0 added support for React, Next.js, Flutter, native Android and iOS, and .NET with Blazor.

Use a single date for a birthday, a range for a hotel stay or multiple dates for a shift schedule. Developers can use the built-in controls or design their own interface around the same calendar rules.

## Where the dates come from

Bikram Sambat months have 29 to 32 days, and their lengths can change from year to year. The library bundles a month table adapted from Subesh Bhandari’s nepali-date-converter 3.4.2. It covers 2000 through 2090 BS and works offline.

The conversion tests check all 33,238 supported dates by converting each one to AD and back. This checks that both directions agree. For critical deadlines, confirm the date against an official calendar.

The optional holiday markers in version 2.0.0 use selected dates from Nepal Rastra Bank’s 2083 BS holiday list. Some observances apply only to certain regions or communities.

## License and contributions

Nepali Calendar is open source under the MIT License. You can use it in personal and commercial apps. Keep the copyright and license notices when distributing copies or substantial portions of the code.

To report a date error, share the BS date, the AD date you expected and the source you checked. For a picker issue, include your platform, package version and a small example. You can also contribute translations, tests and fixes on GitHub.

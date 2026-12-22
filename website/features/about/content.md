## Who built Nepali Calendar

Jiban built Nepali Calendar after seeing developers face the same problem across mobile apps. People wanted to choose dates in Bikram Sambat (BS), but the apps expected Gregorian dates (AD). Each team had to build its own picker and check the conversion rules.

Take a booking for १ वैशाख २०८३. A customer can select that date in Nepali, and the app can save 2026-04-14. The customer never has to look up the equivalent date.

## What you can build

The project started with React Native, Expo and a standalone JavaScript date library. Version 2.0.0 added support for React, Next.js, Flutter, native Android and iOS, and .NET with Blazor.

Use a single date for a birthday, a range for a hotel stay or multiple dates for a shift schedule. Developers can use the built-in controls or design their own interface around the same calendar rules.

## Our mission

A person booking an appointment in Nepal should be able to choose a familiar date on any device. Our goal is to make that possible even when the connection drops, and to give developers control over how the calendar looks and works.

## How we build

We test dates in both directions, pay special attention to month boundaries and keep date calculations separate from the interface. Developers can start with a ready-made picker or use the same date tools to build their own.

## License and contributions

Nepali Calendar is open source under the MIT License. You can use it in personal and commercial apps. Keep the copyright and license notices when distributing copies or substantial portions of the code.

To report a date error, share the BS date, the AD date you expected and the source you checked. For a picker issue, include your platform, package version and a small example. You can also contribute translations, tests and fixes on GitHub.

## Where the dates come from

Version 2.0.1 converts dates offline with our own engine. We calculated month lengths from Hamro Patro dates for 2000–2100 BS. Future dates may change. The festival list covers 2075–2083 BS plus one historical entry in 2007 BS, with selected government holiday notices for 2083. Check local announcements before planning a closure.

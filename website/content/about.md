## Why we built it

A booking form in Nepal might ask for a date in Bikram Sambat (BS) while the reservation system stores a Gregorian date (AD). Someone choosing १ वैशाख २०८३ should be able to pick that day directly. The app can store 2026-04-14 without asking the person making the booking to convert it.

Jiban Budhathoki created Nepali Calendar so developers can add that experience to their apps without rebuilding the date calculations and picker controls for every project.

## How it works

Bikram Sambat months can have 29, 30, 31 or 32 days. Their lengths vary by year. The library uses a bundled table covering 2000 through 2090 BS, so conversion works offline. Apps can show dates in English or Nepali and use their own controls.

We test every supported date by converting it to the Gregorian calendar and back. These tests check that both directions agree. For important deadlines, check the date against an official calendar as well.

## Help improve the calendar

If a conversion looks wrong, include the BS date, the Gregorian date you expected and the calendar you checked. For a picker issue, include your platform, library version and a short example that reproduces it.

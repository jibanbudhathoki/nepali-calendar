# Nepali Calendar for Flutter

Use offline Bikram Sambat dates and Material pickers in a Flutter app. The Git dependency needs Git on your development machine. Use Flutter 3.27 or newer with Dart 3.6 or newer. The automated tests run on stable Flutter.

## Install

Merge these entries into your app's pubspec.yaml under the existing dependencies key.

```yaml
dependencies:
  flutter:
    sdk: flutter
  nepali_calendar:
    git:
      url: https://github.com/jibanbudhathoki/nepali-calendar.git
      ref: v2.0.1-development
      path: flutter
```

Run `flutter pub get`. Keep `uses-material-design: true` in your Flutter configuration for navigation icons. Use fonts that include Devanagari in apps with custom font families.

## Choose a date

Place this widget inside a MaterialApp. The controller owns the selection, visible month and limits. A selection yields a BsDate with Gregorian civil fields available through date.ad in UTC.

```dart
import 'package:flutter/material.dart';
import 'package:nepali_calendar/nepali_calendar.dart';

class BookingDate extends StatefulWidget {
  const BookingDate({super.key});
  @override
  State<BookingDate> createState() => _BookingDateState();
}

class _BookingDateState extends State<BookingDate> {
  final calendar = NepaliCalendarController(
    initialMonth: BsDate(2083, 1, 1),
    disabledDates: [BsDate(2083, 1, 7)],
    onChange: (dates) {
      if (dates.isNotEmpty) debugPrint('${dates.first} → ${dates.first.ad}');
    },
  );

  @override
  void dispose() {
    calendar.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Column(
    mainAxisSize: MainAxisSize.min,
    children: [
      NepaliDateSelect(controller: calendar, nepali: true),
      NepaliDatePicker(
        controller: calendar,
        bottomSheet: true,
        theme: const NepaliCalendarTheme(nepali: true, showHolidays: true),
      ),
    ],
  );
}
```

## Pickers and navigation

Use NepaliCalendar for a month or NepaliWeekCalendar for a week. Both take a controller. Tap a day, swipe horizontally or use arrow keys and Enter. NepaliYearPicker, NepaliMonthPicker and NepaliDateSelect work independently. NepaliDateInput accepts ASCII and Devanagari digits, validates while typing and commits on submit. NepaliDatePicker opens a dialog by default. For an imperative sheet await showNepaliCalendarSheet(context: context, controller: calendar).

Use SelectionMode.range with NepaliDateRangePicker. The first tap sets the start, the second orders the two endpoints, and a third starts a new range. Bounds and disabled rules apply to endpoints. Use SelectionMode.multiple with NepaliMultiDatePicker to toggle sorted dates. Use distinct controllers for different selection modes.

```dart
final range = NepaliCalendarController(
  mode: SelectionMode.range,
  minimum: BsDate(2082, 1, 1),
  maximum: BsDate(2084, 12, 1),
  isDateDisabled: (d) => d.weekday == 6,
);
final picker = NepaliDateRangePicker(controller: range);
```

## Custom UI

Set light and dark ColorSchemes on MaterialApp. Override accent, onAccent and surface or replace day contents with dayBuilder. Labels, keyboard handling and date validation stay on the outer cell. Set triggerBuilder on NepaliDatePicker to replace its button.

```dart
NepaliCalendar(
  controller: calendar,
  theme: NepaliCalendarTheme(
    accent: Colors.indigo,
    onAccent: Colors.white,
    showEnglishDate: true,
    showHolidays: true,
    events: [CalendarEvent(BsDate(2083, 1, 3), 'Design review')],
    dayBuilder: (context, state) => Text(
      '${state.date.day}${state.events.isEmpty ? "" : " •"}',
      style: TextStyle(color: state.selected ? Colors.white : Colors.teal),
    ),
  ),
)
```

For fully custom controls, listen to the controller with ListenableBuilder. Read anchor and selected. Render monthGrid or weekGrid, check available(date), and call select(date). For navigation use chooseMonth(year, month), goTo(date) or step(1). The step method returns a target date or null. Programmatic updates use setSelection without firing onChange. Dispose each controller when its owner leaves the tree.

## Date math

```dart
final bs = parseBS('२०८३-०१-०१')!;
assert(bsToAd(bs) == DateTime.utc(2026, 4, 14));
assert(adToBs(bs.ad) == bs);
assert(formatBS(bs, nepali: true) == '१ वैशाख २०८३');
assert(addDays(bs, 1).day == 2);
```

Dates run from 2000-01-01 to 2100-12-31 BS. Sunday is 0. Gregorian inputs use their civil fields. today() uses Nepal time. Selected government holiday markers cover 2083 BS only. Community month lengths may change. Check official sources for critical deadlines. See NOTICE for attribution.

## Run the example

Clone the repository and run these commands from its root. The example shares one controller across the grid, fields, manual input and popup.

```sh
cd flutter
flutter pub get
flutter analyze
flutter test
cd example
flutter create --platforms=android,ios,web --project-name nepali_calendar_example .
flutter pub get
flutter run
```

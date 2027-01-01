## Flutter

The selection uses BsDate in both views. Read its Gregorian date through the AD property shown below. Use the platform dialog or sheet for a modal layout.

```yaml
dependencies:
  nepali_calendar:
    git:
      url: https://github.com/jibanbudhathoki/nepali-calendar.git
      path: flutter
      ref: v2.0.2-development
```

```dart
import 'package:nepali_calendar/nepali_calendar.dart';

// Keep the controller in State and dispose it when the screen closes.
final controller = NepaliCalendarController(
  mode: SelectionMode.range,
  onChange: (dates) => print(dates.map((d) => d.ad)),
);
Widget picker() => NepaliCalendar(controller: controller, switchable: true);
Widget adPicker() => EnglishDatePicker(controller: controller, bottomSheet: true);
```

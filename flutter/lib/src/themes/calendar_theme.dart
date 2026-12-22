// Retain the SDK import for applications on Flutter 3.27 through 3.47.
// ignore: deprecated_member_use
import 'package:flutter/material.dart';

import '../core/calendar.dart';

class CalendarEvent {
  final BsDate date;
  final String title;
  final Color? color;
  const CalendarEvent(this.date, this.title, {this.color});
}

class DayState {
  final BsDate date;
  final bool selected, inRange, disabled, isToday;
  final List<CalendarEvent> events;
  const DayState(
    this.date,
    this.selected,
    this.inRange,
    this.disabled,
    this.isToday,
    this.events,
  );
}

typedef DayBuilder = Widget Function(BuildContext context, DayState day);

class NepaliCalendarTheme {
  final bool nepali, showEnglishDate, highlightSaturday, showHolidays, swipe;
  final Color? accent, onAccent, surface;
  final DayBuilder? dayBuilder;
  final List<CalendarEvent> events;
  const NepaliCalendarTheme({
    this.nepali = false,
    this.showEnglishDate = false,
    this.highlightSaturday = true,
    this.showHolidays = false,
    this.swipe = true,
    this.accent,
    this.onAccent,
    this.surface,
    this.dayBuilder,
    this.events = const [],
  });
}

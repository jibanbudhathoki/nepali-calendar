part of '../core/calendar.dart';

List<String> monthNames(bool nepali) =>
    (nepali ? table.nepali : table.english).split(' ');
List<String> weekdays(bool nepali) =>
    (nepali ? table.weekNe : table.weekEn).split(' ');
final _holidays = table.holidays
    .split('~')
    .map((line) => line.split('|'))
    .toList();
List<String> holidaysFor(BsDate date, {bool nepali = false}) => [
  for (final row in _holidays)
    if (row.first == date.ordinal.toString()) row[nepali ? 2 : 1],
];

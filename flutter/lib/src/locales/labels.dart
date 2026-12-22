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

final _listings = _indexListings();
Map<int, List<List<String>>> _indexListings() {
  final index = <int, List<List<String>>>{};
  for (final chunk in table.listings) {
    for (final line in chunk.split('~')) {
      final row = line.split('|');
      (index[int.parse(row.first)] ??= []).add(row);
    }
  }
  return index;
}

List<String> observancesFor(BsDate date, {bool nepali = false, bool holidaysOnly = false}) => [
  for (final row in _listings[date.ordinal] ?? const <List<String>>[])
    if (!holidaysOnly || row[3] == '1') row[nepali ? 2 : 1],
];

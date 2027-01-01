part of '../core/calendar.dart';

List<BsDate?> monthGrid(int year, int month) {
  final start = BsDate(year, month, 1).weekday,
      length = daysInMonth(year, month);
  return List.generate(
    ((start + length + 6) ~/ 7) * 7,
    (i) => i < start || i >= start + length
        ? null
        : BsDate(year, month, i - start + 1),
  );
}

List<BsDate?> weekGrid(BsDate d) => List.generate(7, (i) {
  final n = d.ordinal - d.weekday + i;
  return n < 0 || n >= totalDays ? null : fromOrdinal(n);
});

List<BsDate?> gregorianGrid(BsDate anchor) {
  final a = anchor.ad;
  final first = DateTime.utc(a.year, a.month);
  final pad = first.weekday % 7;
  final length = DateTime.utc(a.year, a.month + 1, 0).day;
  return List.generate((pad + length + 6) ~/ 7 * 7, (i) {
    final date = first.add(Duration(days: i - pad));
    if (date.month != a.month || date.isBefore(minDate.ad) || date.isAfter(maxDate.ad)) return null;
    return adToBs(date);
  });
}

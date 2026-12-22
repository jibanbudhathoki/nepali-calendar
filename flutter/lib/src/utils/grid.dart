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

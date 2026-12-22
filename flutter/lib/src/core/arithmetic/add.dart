part of '../calendar.dart';

BsDate addDays(BsDate d, int n) => fromOrdinal(d.ordinal + n);
int differenceInDays(BsDate a, BsDate b) => a.ordinal - b.ordinal;
BsDate addMonths(BsDate d, int n) {
  final i = (d.year - 2000) * 12 + d.month - 1 + n;
  RangeError.checkValueInInterval(i, 0, _offsets.length - 2);
  final y = 2000 + i ~/ 12, m = i % 12 + 1;
  return BsDate(y, m, d.day.clamp(1, daysInMonth(y, m)));
}

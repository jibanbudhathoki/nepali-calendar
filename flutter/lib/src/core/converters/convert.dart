part of '../calendar.dart';

final _epoch = DateTime.utc(1943, 4, 14);
final _offsets = () {
  final offsets = [0];
  for (int i = 0; i < table.lengths.length; i += 2) {
    offsets.add(offsets.last + int.parse(table.lengths.substring(i, i + 2)));
  }
  return offsets;
}();
int get totalDays => _offsets.last;
BsDate fromOrdinal(int n) {
  RangeError.checkValueInInterval(n, 0, totalDays - 1);
  int lo = 0, hi = _offsets.length - 1;
  while (lo + 1 < hi) {
    final mid = (lo + hi) ~/ 2;
    if (_offsets[mid] <= n) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return BsDate(2000 + lo ~/ 12, lo % 12 + 1, n - _offsets[lo] + 1);
}

DateTime bsToAd(BsDate d) => d.ad;

/// Uses the supplied civil fields without a timezone conversion.
BsDate adToBs(DateTime d) =>
    fromOrdinal(DateTime.utc(d.year, d.month, d.day).difference(_epoch).inDays);
BsDate today([DateTime? instant]) => adToBs(
  (instant ?? DateTime.now()).toUtc().add(
    const Duration(hours: 5, minutes: 45),
  ),
);

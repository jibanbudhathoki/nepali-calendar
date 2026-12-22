part of '../calendar.dart';

int daysInMonth(int year, int month) {
  RangeError.checkValueInInterval(year, 2000, 2090);
  RangeError.checkValueInInterval(month, 1, 12);
  final i = (year - 2000) * 12 + month - 1;
  return _offsets[i + 1] - _offsets[i];
}

bool isValidBS(int y, int m, int d) =>
    y >= 2000 &&
    y <= 2090 &&
    m >= 1 &&
    m <= 12 &&
    d > 0 &&
    d <= daysInMonth(y, m);
BsDate? parseBS(String input) {
  final ascii = input.trim().replaceAllMapped(
    RegExp('[०-९]'),
    (m) => (m[0]!.codeUnitAt(0) - 2406).toString(),
  );
  final match = RegExp(r'^(\d{4})([-/.])(\d{1,2})\2(\d{1,2})$')
      .firstMatch(ascii);
  if (match == null) return null;
  final y = int.parse(match[1]!),
      m = int.parse(match[3]!),
      d = int.parse(match[4]!);
  return isValidBS(y, m, d) ? BsDate(y, m, d) : null;
}

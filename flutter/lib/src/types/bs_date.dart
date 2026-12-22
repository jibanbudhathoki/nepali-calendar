part of '../core/calendar.dart';

/// Immutable one-based Bikram Sambat civil date.
final class BsDate implements Comparable<BsDate> {
  final int year, month, day;
  const BsDate._(this.year, this.month, this.day);
  factory BsDate(int year, int month, int day) {
    if (day < 1 || day > daysInMonth(year, month))
      throw ArgumentError('Invalid BS day');
    return BsDate._(year, month, day);
  }
  int get ordinal => _offsets[(year - 2000) * 12 + month - 1] + day - 1;
  int get weekday => (ordinal + 3) % 7;
  DateTime get ad => _epoch.add(Duration(days: ordinal));
  @override
  int compareTo(BsDate other) => ordinal - other.ordinal;
  @override
  bool operator ==(Object other) => other is BsDate && ordinal == other.ordinal;
  @override
  int get hashCode => ordinal;
  @override
  String toString() =>
      '$year-${month.toString().padLeft(2, "0")}-${day.toString().padLeft(2, "0")}';
}

const minDate = BsDate._(2000, 1, 1), maxDate = BsDate._(2100, 12, 31);

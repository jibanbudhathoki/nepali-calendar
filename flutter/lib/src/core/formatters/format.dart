part of '../calendar.dart';

String digits(Object value, {bool nepali = false}) => nepali
    ? value.toString().replaceAllMapped(
        RegExp('[0-9]'),
        (m) => String.fromCharCode(2406 + int.parse(m[0]!)),
      )
    : value.toString();
String formatBS(BsDate d, {bool nepali = false}) => digits(
  '${d.day} ${monthNames(nepali)[d.month - 1]} ${d.year}',
  nepali: nepali,
);

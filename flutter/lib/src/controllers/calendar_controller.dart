import 'package:flutter/foundation.dart';

import '../core/calendar.dart';

enum SelectionMode { single, range, multiple }

/// Supply this controller to multiple widgets to synchronize navigation and selection.
class NepaliCalendarController extends ChangeNotifier {
  final SelectionMode mode;
  final BsDate minimum, maximum;
  final Set<BsDate> disabled;
  final bool Function(BsDate)? isDateDisabled;
  final ValueChanged<List<BsDate>>? onChange;
  final ValueChanged<BsDate>? onMonthChange;
  late BsDate _anchor;
  List<BsDate> _selected = const [];
  NepaliCalendarController({
    this.mode = SelectionMode.single,
    this.minimum = minDate,
    this.maximum = maxDate,
    Iterable<BsDate> disabledDates = const [],
    this.isDateDisabled,
    this.onChange,
    this.onMonthChange,
    BsDate? initialMonth,
    List<BsDate> value = const [],
  }) : disabled = Set.unmodifiable(disabledDates) {
    if (minimum.compareTo(maximum) > 0)
      throw ArgumentError('Reversed date bounds');
    _anchor = _clamp(initialMonth ?? value.firstOrNull ?? today());
    _selected = _normalize(value);
  }
  BsDate get anchor => _anchor;
  List<BsDate> get selected => _selected;
  bool available(BsDate d) =>
      d.compareTo(minimum) >= 0 &&
      d.compareTo(maximum) <= 0 &&
      !disabled.contains(d) &&
      !(isDateDisabled?.call(d) ?? false);
  BsDate _clamp(BsDate d) => d.compareTo(minimum) < 0
      ? minimum
      : d.compareTo(maximum) > 0
      ? maximum
      : d;
  List<BsDate> _normalize(Iterable<BsDate> dates) {
    final values = mode == SelectionMode.multiple
        ? dates.toSet().toList()
        : dates.toList();
    if (values.any((d) => !available(d)) ||
        mode == SelectionMode.single && values.length > 1 ||
        mode == SelectionMode.range && values.length > 2)
      throw ArgumentError('Invalid selection');
    return List.unmodifiable(values..sort());
  }

  void setSelection(Iterable<BsDate> dates) {
    _selected = _normalize(dates);
    if (_selected.isNotEmpty) _navigate(_selected.last);
    notifyListeners();
  }

  void clear() {
    setSelection([]);
    onChange?.call(selected);
  }

  void _navigate(BsDate date) {
    final old = anchor;
    _anchor = _clamp(date);
    if (old.month != anchor.month || old.year != anchor.year)
      onMonthChange?.call(BsDate(anchor.year, anchor.month, 1));
  }

  void goTo(BsDate date) {
    _navigate(date);
    notifyListeners();
  }

  void chooseMonth(int year, int month) => goTo(BsDate(year, month, 1));
  bool select(BsDate d) {
    if (!available(d)) return false;
    _selected = _normalize(switch (mode) {
      SelectionMode.single => [d],
      SelectionMode.range => selected.length == 1 ? [selected.first, d] : [d],
      SelectionMode.multiple =>
        selected.contains(d) ? selected.where((e) => e != d) : [...selected, d],
    });
    _navigate(d);
    notifyListeners();
    onChange?.call(selected);
    return true;
  }

  bool inRange(BsDate d) =>
      mode == SelectionMode.range &&
      selected.length == 2 &&
      d.compareTo(selected.first) > 0 &&
      d.compareTo(selected.last) < 0;
  BsDate? step(int direction, {bool weekly = false}) {
    if (direction != 1 && direction != -1) throw ArgumentError.value(direction);
    if (weekly) {
      final start = anchor.ordinal - anchor.weekday;
      if (direction < 0
          ? start <= minimum.ordinal
          : start + 7 > maximum.ordinal)
        return null;
      return fromOrdinal(
        (anchor.ordinal + direction * 7).clamp(
          minimum.ordinal,
          maximum.ordinal,
        ),
      );
    }
    final limit = direction < 0 ? minimum : maximum;
    if (anchor.year == limit.year && anchor.month == limit.month) return null;
    return _clamp(addMonths(anchor, direction));
  }
}

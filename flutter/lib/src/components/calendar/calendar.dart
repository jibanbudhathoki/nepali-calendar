import 'dart:async';
import 'package:flutter/services.dart';

// Retain the SDK import for applications on Flutter 3.27 through 3.47.
// ignore: deprecated_member_use
import 'package:flutter/material.dart';

import '../../controllers/calendar_controller.dart';
import '../../core/calendar.dart';
import '../../themes/calendar_theme.dart';
import '../year_picker/year_picker.dart';
import '../month_picker/month_picker.dart';

class NepaliCalendar extends StatefulWidget {
  final NepaliCalendarController controller;
  final NepaliCalendarTheme theme;
  final bool weekly;
  final ValueChanged<BsDate>? onDateSelect;
  const NepaliCalendar({
    super.key,
    required this.controller,
    this.theme = const NepaliCalendarTheme(),
    this.weekly = false,
    this.onDateSelect,
  });
  @override
  State<NepaliCalendar> createState() => _CalendarState();
}

class NepaliWeekCalendar extends NepaliCalendar {
  const NepaliWeekCalendar({
    super.key,
    required super.controller,
    super.theme,
    super.onDateSelect,
  }) : super(weekly: true);
}

class _CalendarState extends State<NepaliCalendar> {
  late final Timer timer;
  final Map<BsDate, FocusNode> _focus = {};

  KeyEventResult _handleKey(BsDate from, KeyEvent event) {
    if (event is! KeyDownEvent && event is! KeyRepeatEvent)
      return KeyEventResult.ignored;
    final delta = {
      LogicalKeyboardKey.arrowLeft: -1,
      LogicalKeyboardKey.arrowRight: 1,
      LogicalKeyboardKey.arrowUp: -7,
      LogicalKeyboardKey.arrowDown: 7,
    }[event.logicalKey];
    if (delta == null) return KeyEventResult.ignored;
    final c = widget.controller;
    for (int n = from.ordinal + delta;
        n >= c.minimum.ordinal && n <= c.maximum.ordinal;
        n += delta) {
      final target = fromOrdinal(n);
      if (!c.available(target)) continue;
      c.goTo(target);
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted) _focus[target]?.requestFocus();
      });
      break;
    }
    return KeyEventResult.handled;
  }

  BsDate now = today();
  @override
  void initState() {
    super.initState();
    timer = Timer.periodic(const Duration(minutes: 1), (_) {
      final next = today();
      if (next != now) setState(() => now = next);
    });
  }

  @override
  void dispose() {
    timer.cancel();
    for (final node in _focus.values) {
      node.dispose();
    }
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => ListenableBuilder(
        listenable: widget.controller,
        builder: (context, _) {
          final c = widget.controller,
              t = widget.theme,
              a = c.anchor,
              ne = t.nepali;
          final palette = Theme.of(context).colorScheme,
              accent = t.accent ?? palette.primary;
          final days = widget.weekly ? weekGrid(a) : monthGrid(a.year, a.month);
          // Dispose nodes only after the previous grid leaves its animation.
          WidgetsBinding.instance.addPostFrameCallback((_) {
            if (!mounted) return;
            _focus.removeWhere((d, node) {
              if (node.context != null) return false;
              node.dispose();
              return true;
            });
          });
          final prev = c.step(-1, weekly: widget.weekly),
              next = c.step(1, weekly: widget.weekly);
          List<CalendarEvent> events(BsDate d) => [
                ...t.events.where((e) => e.date == d),
                if (t.showHolidays)
                  for (final title in holidaysFor(d, nepali: ne))
                    CalendarEvent(d, title, color: palette.error),
              ];
          Widget cell(BsDate? d) {
            if (d == null) return const SizedBox.shrink();
            final state = DayState(
              d,
              c.selected.contains(d),
              c.inRange(d),
              !c.available(d),
              now == d,
              events(d),
            );
            final fg = state.selected
                ? t.onAccent ?? palette.onPrimary
                : t.highlightSaturday && d.weekday == 6
                    ? palette.error
                    : palette.onSurface;
            return Semantics(
                label: [
                  formatBS(d, nepali: ne),
                  ...state.events.map((e) => e.title),
                ].join(', '),
                selected: state.selected,
                enabled: !state.disabled,
                button: true,
                child: Opacity(
                  opacity: state.disabled ? 0.38 : 1,
                  child: Material(
                    color: state.selected
                        ? accent
                        : state.inRange
                            ? palette.primaryContainer
                            : Colors.transparent,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(12),
                      side: state.isToday
                          ? BorderSide(color: accent)
                          : BorderSide.none,
                    ),
                    child: Focus(
                      canRequestFocus: false,
                      onKeyEvent: (_, event) => _handleKey(d, event),
                      child: InkWell(
                        focusNode: _focus.putIfAbsent(d, () => FocusNode()),
                        key: ValueKey('bs-$d'),
                        borderRadius: BorderRadius.circular(12),
                        onTap: state.disabled
                            ? null
                            : () {
                                if (c.select(d)) widget.onDateSelect?.call(d);
                              },
                        child: ExcludeSemantics(
                          child: Center(
                            child: t.dayBuilder?.call(context, state) ??
                                Column(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    Text(
                                      digits(d.day, nepali: ne),
                                      style: TextStyle(
                                        color: fg,
                                        fontWeight: FontWeight.w600,
                                      ),
                                    ),
                                    if (t.showEnglishDate)
                                      Text(
                                        '${d.ad.day}',
                                        style:
                                            TextStyle(color: fg, fontSize: 11),
                                      ),
                                    if (state.events.isNotEmpty)
                                      Row(
                                        mainAxisSize: MainAxisSize.min,
                                        children: [
                                          for (final e in state.events.take(3))
                                            Container(
                                              width: 5,
                                              height: 5,
                                              margin:
                                                  const EdgeInsets.symmetric(
                                                horizontal: 1,
                                              ),
                                              decoration: BoxDecoration(
                                                shape: BoxShape.circle,
                                                color: state.selected
                                                    ? fg
                                                    : e.color ?? accent,
                                              ),
                                            ),
                                        ],
                                      ),
                                  ],
                                ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ));
          }

          return Material(
            color: t.surface ?? palette.surface,
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Row(
                  children: [
                    IconButton(
                      tooltip: ne ? 'अघिल्लो' : 'Previous',
                      onPressed: prev == null ? null : () => c.goTo(prev),
                      icon: const Icon(Icons.chevron_left),
                    ),
                    Expanded(
                      flex: 4,
                      child: NepaliMonthPicker(controller: c, nepali: ne),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      flex: 3,
                      child: NepaliYearPicker(controller: c, nepali: ne),
                    ),
                    IconButton(
                      tooltip: ne ? 'अर्को' : 'Next',
                      onPressed: next == null ? null : () => c.goTo(next),
                      icon: const Icon(Icons.chevron_right),
                    ),
                  ],
                ),
                Row(
                  children: [
                    for (final name in weekdays(ne))
                      Expanded(
                        child: Center(child: FittedBox(child: Text(name))),
                      ),
                  ],
                ),
                GestureDetector(
                  behavior: HitTestBehavior.opaque,
                  onHorizontalDragEnd: !t.swipe
                      ? null
                      : (details) {
                          final dx = details.primaryVelocity ?? 0;
                          final target = dx < 0 ? next : prev;
                          if (dx.abs() > 100 && target != null) c.goTo(target);
                        },
                  child: AnimatedSwitcher(
                    duration: Duration(
                      milliseconds:
                          MediaQuery.disableAnimationsOf(context) ? 0 : 180,
                    ),
                    transitionBuilder: (child, animation) => FadeTransition(
                      opacity: animation,
                      child: SlideTransition(
                        position: Tween(
                          begin: const Offset(.06, 0),
                          end: Offset.zero,
                        ).animate(animation),
                        child: child,
                      ),
                    ),
                    child: Table(
                      key: ValueKey(days.whereType<BsDate>().first),
                      children: [
                        for (var i = 0; i < days.length; i += 7)
                          TableRow(
                            children: [
                              for (final d in days.skip(i).take(7))
                                ConstrainedBox(
                                  constraints:
                                      const BoxConstraints(minHeight: 52),
                                  child: cell(d),
                                ),
                            ],
                          ),
                      ],
                    ),
                  ),
                ),
                TextButton(
                  onPressed: now.compareTo(c.minimum) < 0 ||
                          now.compareTo(c.maximum) > 0
                      ? null
                      : () => c.goTo(now),
                  child: Text(ne ? 'आज' : 'Today'),
                ),
                for (final d in c.selected)
                  for (final event in events(d))
                    Text(event.title, style: TextStyle(color: event.color)),
              ],
            ),
          );
        },
      );
}

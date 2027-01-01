// Retain the SDK import for applications on Flutter 3.27 through 3.47.
// ignore: deprecated_member_use
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter/services.dart';
import 'package:nepali_calendar/nepali_calendar.dart';

void main() {
  final first = BsDate(2083, 1, 1);
  test('all 36890 days, bounds and all 1212 month grids', () {
    expect(totalDays, 36890);
    for (int i = 0; i < totalDays; i++) {
      final d = fromOrdinal(i);
      expect(adToBs(DateTime.utc(1943, 4, 14 + i)), d);
      expect(bsToAd(d), DateTime.utc(1943, 4, 14 + i));
      if (d.ad.day == 1 || i == 0) expect(gregorianGrid(d).whereType<BsDate>().first,d);
      if (d.day == 1) {
        final grid = monthGrid(d.year, d.month);
        expect(grid.length % 7, 0);
        expect(grid.indexOf(d), d.ad.weekday % 7);
        expect(grid.whereType<BsDate>().length, daysInMonth(d.year, d.month));
      }
    }
    expect(() => fromOrdinal(-1), throwsRangeError);
    expect(() => addDays(maxDate, 1), throwsRangeError);
    expect(weekGrid(minDate).first, isNull);
    expect(weekGrid(maxDate).whereType<BsDate>().last, maxDate);
    expect(addMonths(BsDate(2083, 3, 32), 1).day, daysInMonth(2083, 4));
  });
  test('local date, parsing and holidays', () {
    expect(today(DateTime.utc(2026, 4, 13, 18, 15)), first);
    expect(parseBS('२०८३/१/१'), first);
    expect(parseBS('2083-01/01'), isNull);
    expect(parseBS('2083-04-32'), isNull);
    expect(holidaysFor(first), contains('Nepali New Year'));
    expect(observancesFor(first), contains("Mesh Sankranti"));
    expect(formatBS(first, nepali: true), '१ वैशाख २०८३');
  });
  test('reverse range, toggle and bounds', () {
    final end = addDays(first, 34);
    final range = NepaliCalendarController(
      mode: SelectionMode.range,
      minimum: first,
      maximum: end,
      disabledDates: [addDays(first, 1)],
    );
    expect(range.select(addDays(first, 1)), false);
    range.select(end);
    range.select(first);
    expect(range.selected, [first, end]);
    expect(range.inRange(addDays(first, 3)), true);
    expect(range.step(-1), isNull);
    range.select(first);
    expect(range.selected, [first]);
    final multi = NepaliCalendarController(mode: SelectionMode.multiple);
    multi.select(end);
    multi.select(first);
    multi.select(end);
    expect(multi.selected, [first]);
    multi.clear();
    expect(multi.selected, isEmpty);
  });
  Widget app(Widget w) => MaterialApp(
        home: Scaffold(
          body: SingleChildScrollView(child: SizedBox(width: 340, child: w)),
        ),
      );
  testWidgets('custom days, disabled cell, holidays, swipe and week', (
    tester,
  ) async {
    final c = NepaliCalendarController(
      initialMonth: first,
      disabledDates: [addDays(first, 1)],
    );
    await tester.pumpWidget(
      app(
        NepaliCalendar(
          controller: c,
          theme: NepaliCalendarTheme(
            showHolidays: true,
            dayBuilder: (_, s) => Text('day ${s.date.day}'),
          ),
        ),
      ),
    );
    await tester.tap(find.text('day 2'));
    expect(c.selected, isEmpty);
    await tester.tap(find.text('day 1'));
    await tester.pumpAndSettle();
    expect(find.text('Nepali New Year'), findsOneWidget);
    await tester.fling(find.byType(Table), const Offset(-240, 0), 900);
    await tester.pumpAndSettle();
    expect(c.anchor.month, 2);
    await tester.pumpWidget(app(NepaliWeekCalendar(controller: c)));
    expect(find.byType(Table), findsOneWidget);
  });
  testWidgets('choose year month and day, submit Nepali digits', (
    tester,
  ) async {
    final c = NepaliCalendarController(initialMonth: first);
    await tester.pumpWidget(
      app(
        Column(
          children: [
            NepaliDateSelect(controller: c),
            NepaliDateInput(controller: c),
          ],
        ),
      ),
    );
    Future<void> pick(int i, String label) async {
      await tester.tap(find.byType(DropdownButton<int>).at(i));
      await tester.pumpAndSettle();
      // A long dropdown can place the selected year at the viewport edge.
      final menu = find.byType(ListView);
      final option = find.descendant(of: menu, matching: find.text(label));
      await tester.scrollUntilVisible(
        option,
        i == 0 && int.parse(label) < c.anchor.year ? -120 : 120,
        scrollable: find.descendant(of: menu, matching: find.byType(Scrollable)),
      );
      await tester.pumpAndSettle();
      await tester.tap(option);
      await tester.pumpAndSettle();
    }

    await pick(0, '2082');
    await pick(1, 'Jestha');
    await pick(2, '3');
    expect(c.selected.single, BsDate(2082, 2, 3));
    await pick(0, '2100');
    await pick(1, 'Chaitra');
    await pick(2, '31');
    expect(c.selected.single, maxDate);
    await tester.enterText(find.byType(TextFormField), '२०८३-१-१');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await tester.pumpAndSettle();
    expect(c.selected.single, first);
  });
  testWidgets('keyboard skips unavailable dates and crosses a month',
      (tester) async {
    final c = NepaliCalendarController(
        initialMonth: first, disabledDates: [BsDate(2083, 1, 31)]);
    await tester.pumpWidget(app(NepaliCalendar(controller: c)));
    tester
        .widget<InkWell>(find.byKey(const ValueKey('bs-2083-01-30')))
        .focusNode!
        .requestFocus();
    await tester.pump();
    await tester.sendKeyEvent(LogicalKeyboardKey.arrowRight);
    await tester.pumpAndSettle();
    expect(c.anchor, BsDate(2083, 2, 1));
    await tester.sendKeyEvent(LogicalKeyboardKey.enter);
    await tester.pumpAndSettle();
    expect(c.selected, [BsDate(2083, 2, 1)]);
  });
  for (final sheet in [true, false]) {
    testWidgets('modal selection sheet=$sheet', (tester) async {
      final c = NepaliCalendarController(initialMonth: first);
      await tester.pumpWidget(
        app(NepaliDatePicker(controller: c, bottomSheet: sheet)),
      );
      await tester.tap(find.text('Choose date'));
      await tester.pumpAndSettle();
      await tester.tap(find.byKey(ValueKey('bs-$first')));
      await tester.pumpAndSettle();
      expect(find.byType(NepaliCalendar), findsNothing);
      expect(c.selected.single, first);
    });
  }
}

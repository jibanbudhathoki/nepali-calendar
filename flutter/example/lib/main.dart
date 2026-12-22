// Retain the SDK import for applications on Flutter 3.27 through 3.47.
// ignore: deprecated_member_use
import 'package:flutter/material.dart';
import 'package:nepali_calendar/nepali_calendar.dart';

void main() => runApp(
  MaterialApp(
    theme: ThemeData(colorSchemeSeed: Colors.teal),
    darkTheme: ThemeData(
      colorSchemeSeed: Colors.teal,
      brightness: Brightness.dark,
    ),
    home: const Demo(),
  ),
);

class Demo extends StatefulWidget {
  const Demo({super.key});
  @override
  State<Demo> createState() => _Demo();
}

class _Demo extends State<Demo> {
  final controllers = [
    for (final mode in SelectionMode.values)
      NepaliCalendarController(
        mode: mode,
        initialMonth: BsDate(2083, 1, 1),
        disabledDates: [BsDate(2083, 1, 7)],
      ),
  ];
  bool ne = false, weekly = false;
  SelectionMode mode = SelectionMode.single;
  @override
  void dispose() {
    for (final c in controllers) {
      c.dispose();
    }
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final c = controllers[mode.index];
    final t = NepaliCalendarTheme(
      nepali: ne,
      showEnglishDate: true,
      showHolidays: true,
      events: [CalendarEvent(BsDate(2083, 1, 3), 'Design review')],
    );
    return Scaffold(
      appBar: AppBar(title: const Text('Nepali Calendar')),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.all(12),
          children: [
            Wrap(
              spacing: 8,
              children: [
                for (final m in SelectionMode.values)
                  ChoiceChip(
                    label: Text(m.name),
                    selected: mode == m,
                    onSelected: (_) => setState(() => mode = m),
                  ),
              ],
            ),
            Row(
              children: [
                TextButton(
                  onPressed: () => setState(() => ne = !ne),
                  child: Text(ne ? 'English' : 'नेपाली'),
                ),
                TextButton(
                  onPressed: () => setState(() => weekly = !weekly),
                  child: Text(weekly ? 'Month' : 'Week'),
                ),
                TextButton(onPressed: c.clear, child: const Text('Reset')),
              ],
            ),
            NepaliCalendar(controller: c, theme: t, weekly: weekly),
            ListenableBuilder(
              listenable: c,
              builder: (_, child) => Text(
                c.selected
                    .map(
                      (d) => '$d → ${d.ad.toIso8601String().substring(0, 10)}',
                    )
                    .join('\n'),
              ),
            ),
            NepaliDateSelect(controller: c, nepali: ne),
            NepaliDateInput(controller: c, nepali: ne),
            if (mode == SelectionMode.single) ...[
              NepaliDatePicker(controller: c, theme: t),
              NepaliDatePicker(
                controller: c,
                theme: t,
                bottomSheet: true,
                triggerBuilder: (_, date, open) => FilledButton(
                  onPressed: open,
                  child: const Text('Open sheet'),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}

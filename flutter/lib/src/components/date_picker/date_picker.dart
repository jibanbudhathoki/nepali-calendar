// Retain the SDK import for applications on Flutter 3.27 through 3.47.
// ignore: deprecated_member_use
import 'package:flutter/material.dart';

import '../../controllers/calendar_controller.dart';
import '../../themes/calendar_theme.dart';
import '../../core/calendar.dart';
import '../calendar/calendar.dart';

void _finish(BuildContext context, NepaliCalendarController controller, BsDate date) {
  if (controller.mode == SelectionMode.single ||
      controller.mode == SelectionMode.range && controller.selected.length == 2) {
    Navigator.pop(context, date);
  }
}

Future<BsDate?> showNepaliCalendarSheet({
  bool gregorian=false, bool switchable=false,
  required BuildContext context,
  required NepaliCalendarController controller,
  NepaliCalendarTheme theme = const NepaliCalendarTheme(),
}) => showModalBottomSheet<BsDate>(
  context: context,
  isScrollControlled: true,
  useSafeArea: true,
  showDragHandle: true,
  builder: (ctx) => SafeArea(
    child: SingleChildScrollView(
      child: NepaliCalendar(
        gregorian: gregorian, switchable: switchable, controller: controller,
        theme: theme,
        onDateSelect: (d) => _finish(ctx, controller, d),
      ),
    ),
  ),
);

class NepaliDatePicker extends StatelessWidget {
  final NepaliCalendarController controller;
  final NepaliCalendarTheme theme;
  final bool bottomSheet, gregorian, switchable;
  final Widget Function(BuildContext, BsDate?, VoidCallback)? triggerBuilder;
  const NepaliDatePicker({
    super.key,
    required this.controller,
    this.theme = const NepaliCalendarTheme(),
    this.bottomSheet = false, this.gregorian=false,this.switchable=false,
    this.triggerBuilder,
  });
  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: controller,
    builder: (context, _) {
      void open() {
        if (bottomSheet) {
          showNepaliCalendarSheet(
            context: context,
            gregorian: gregorian, switchable: switchable, controller: controller,
            theme: theme,
          );
        } else {
          showDialog<BsDate>(
            context: context,
            builder: (ctx) => Dialog(
              child: SingleChildScrollView(
                child: SizedBox(
                  width: 420,
                  child: NepaliCalendar(
                    gregorian: gregorian, switchable: switchable, controller: controller,
                    theme: theme,
                    onDateSelect: (d) => _finish(ctx, controller, d),
                  ),
                ),
              ),
            ),
          );
        }
      }

      final value = controller.selected.firstOrNull;
      return triggerBuilder?.call(context, value, open) ??
          OutlinedButton.icon(
            onPressed: open,
            icon: const Icon(Icons.calendar_month),
            label: Text(
              value == null
                  ? (theme.nepali ? 'मिति छान्नुहोस्' : 'Choose date')
                  : gregorian ? value.ad.toIso8601String().split("T").first : formatBS(value, nepali: theme.nepali),
            ),
          );
    },
  );
}

typedef NeplaiDatePicker = NepaliDatePicker;
class EnglishDatePicker extends NepaliDatePicker {
  const EnglishDatePicker({super.key,required super.controller,super.theme,super.bottomSheet,super.triggerBuilder,super.switchable}): super(gregorian:true);
}

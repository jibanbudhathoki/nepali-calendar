// Retain the SDK import for applications on Flutter 3.27 through 3.47.
// ignore: deprecated_member_use
import 'package:flutter/material.dart';

import '../../core/calendar.dart';
import '../../controllers/calendar_controller.dart';
import '../month_picker/month_picker.dart';
import '../year_picker/year_picker.dart';

class NepaliDateSelect extends StatelessWidget {
  final NepaliCalendarController controller;
  final bool nepali;
  const NepaliDateSelect({
    super.key,
    required this.controller,
    this.nepali = false,
  });
  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: controller,
    builder: (context, _) {
      final a = controller.anchor;
      final selected = controller.selected
          .where((d) => d.year == a.year && d.month == a.month)
          .lastOrNull;
      return Row(
        children: [
          Expanded(
            flex: 3,
            child: Semantics(
              label: nepali ? 'वर्ष' : 'Year',
              child: NepaliYearPicker(controller: controller, nepali: nepali),
            ),
          ),
          const SizedBox(width: 8),
          Expanded(
            flex: 4,
            child: Semantics(
              label: nepali ? 'महिना' : 'Month',
              child: NepaliMonthPicker(controller: controller, nepali: nepali),
            ),
          ),
          const SizedBox(width: 8),
          Expanded(
            flex: 2,
            child: DropdownButton<int>(
              isExpanded: true,
              value: selected?.day,
              hint: Text(
                nepali ? 'गते' : 'Day',
                overflow: TextOverflow.ellipsis,
              ),
              items: [
                for (int i = 1; i <= daysInMonth(a.year, a.month); i++)
                  DropdownMenuItem(
                    value: i,
                    enabled: controller.available(BsDate(a.year, a.month, i)),
                    child: Text(digits(i, nepali: nepali)),
                  ),
              ],
              onChanged: (v) {
                if (v != null) controller.select(BsDate(a.year, a.month, v));
              },
            ),
          ),
        ],
      );
    },
  );
}

// Retain the SDK import for applications on Flutter 3.27 through 3.47.
// ignore: deprecated_member_use
import 'package:flutter/material.dart';

import '../../controllers/calendar_controller.dart';
import '../../core/calendar.dart';

class NepaliMonthPicker extends StatelessWidget {
  final NepaliCalendarController controller;
  final bool nepali;
  const NepaliMonthPicker({
    super.key,
    required this.controller,
    this.nepali = false,
  });
  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: controller,
    builder: (context, _) {
      final y = controller.anchor.year;
      final names = monthNames(nepali);
      return DropdownButton<int>(
        isExpanded: true,
        value: controller.anchor.month,
        items: [
          for (int i = 1; i <= 12; i++)
            DropdownMenuItem(
              value: i,
              enabled:
                  !(y == controller.minimum.year &&
                          i < controller.minimum.month ||
                      y == controller.maximum.year &&
                          i > controller.maximum.month),
              child: Text(names[i - 1], overflow: TextOverflow.ellipsis),
            ),
        ],
        onChanged: (v) {
          if (v != null) controller.chooseMonth(y, v);
        },
      );
    },
  );
}

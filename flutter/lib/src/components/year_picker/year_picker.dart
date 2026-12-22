// Retain the SDK import for applications on Flutter 3.27 through 3.47.
// ignore: deprecated_member_use
import 'package:flutter/material.dart';

import '../../controllers/calendar_controller.dart';
import '../../core/calendar.dart';

class NepaliYearPicker extends StatelessWidget {
  final NepaliCalendarController controller;
  final bool nepali;
  const NepaliYearPicker({
    super.key,
    required this.controller,
    this.nepali = false,
  });
  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: controller,
    builder: (context, _) => DropdownButton<int>(
      isExpanded: true,
      value: controller.anchor.year,
      items: [
        for (int i = controller.minimum.year; i <= controller.maximum.year; i++)
          DropdownMenuItem(
            value: i,
            child: Text(
              digits(i, nepali: nepali),
              overflow: TextOverflow.ellipsis,
            ),
          ),
      ],
      onChanged: (v) {
        if (v != null) controller.chooseMonth(v, controller.anchor.month);
      },
    ),
  );
}

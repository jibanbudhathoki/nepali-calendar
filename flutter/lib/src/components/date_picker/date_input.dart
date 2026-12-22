// Retain the SDK import for applications on Flutter 3.27 through 3.47.
// ignore: deprecated_member_use
import 'package:flutter/material.dart';

import '../../controllers/calendar_controller.dart';
import '../../core/calendar.dart';

class NepaliDateInput extends StatelessWidget {
  final NepaliCalendarController controller;
  final bool nepali;
  const NepaliDateInput({
    super.key,
    required this.controller,
    this.nepali = false,
  });
  @override
  Widget build(BuildContext context) => TextFormField(
    decoration: InputDecoration(
      labelText: nepali ? 'मिति (वि.सं.)' : 'BS date',
      hintText: nepali ? '२०८३-०१-०१' : 'YYYY-MM-DD',
    ),
    autovalidateMode: AutovalidateMode.onUserInteraction,
    validator: (s) {
      final d = parseBS(s ?? '');
      return d != null && controller.available(d)
          ? null
          : nepali
          ? 'अमान्य मिति'
          : 'Invalid or unavailable date';
    },
    onFieldSubmitted: (s) {
      final d = parseBS(s);
      if (d != null) controller.select(d);
    },
  );
}

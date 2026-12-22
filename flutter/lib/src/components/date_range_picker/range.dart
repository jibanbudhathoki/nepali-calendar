import '../../controllers/calendar_controller.dart';
import '../calendar/calendar.dart';

class NepaliDateRangePicker extends NepaliCalendar {
  NepaliDateRangePicker({
    super.key,
    required super.controller,
    super.theme,
    super.onDateSelect,
  }) : assert(controller.mode == SelectionMode.range);
}

class NepaliMultiDatePicker extends NepaliCalendar {
  NepaliMultiDatePicker({
    super.key,
    required super.controller,
    super.theme,
    super.onDateSelect,
  }) : assert(controller.mode == SelectionMode.multiple);
}

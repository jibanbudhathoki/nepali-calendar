import { NepaliCalendar } from "../Calendar";
import {
  useRangeSelection,
  type RangePickerProps,
} from "../../../hooks/useRangeSelection";
export type { RangePickerProps } from "../../../hooks/useRangeSelection";
export function NepaliDateRangePicker({
  value,
  onChange,
  ...props
}: RangePickerProps) {
  const { range, select } = useRangeSelection({ value, onChange });
  return <NepaliCalendar {...props} range={range} onDateSelect={select} />;
}

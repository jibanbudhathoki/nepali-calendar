import { NepaliCalendar } from "../Calendar";
import {
  useMultiSelection,
  type MultiProps,
} from "../../../hooks/useMultiSelection";
export type { MultiProps } from "../../../hooks/useMultiSelection";
export function NepaliMultiDatePicker({
  value,
  onChange,
  ...props
}: MultiProps) {
  const { dates, toggle } = useMultiSelection({ value, onChange });
  return (
    <NepaliCalendar {...props} selectedDates={dates} onDateSelect={toggle} />
  );
}

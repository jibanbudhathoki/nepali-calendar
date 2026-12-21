import { useState } from "react";
import { NepaliCalendar, type CalendarProps } from "../Calendar";
import type { DateRange } from "../Calendar";
import { ordinal, type CalendarDate } from "../../core";
export type RangePickerProps = Omit<
  CalendarProps,
  "value" | "onDateSelect" | "range"
> & {
  value?: DateRange | null;
  onChange?: (range: DateRange) => void;
};
export function NepaliDateRangePicker({
  value,
  onChange,
  ...props
}: RangePickerProps) {
  const [local, setLocal] = useState<DateRange | null>(null);
  const range = value === undefined ? local : value;
  function select({ bs }: CalendarDate) {
    const next =
      !range || range.end
        ? { start: bs }
        : ordinal(bs) < ordinal(range.start)
          ? { start: bs, end: range.start }
          : { start: range.start, end: bs };
    setLocal(next);
    onChange?.(next);
  }
  return <NepaliCalendar {...props} range={range} onDateSelect={select} />;
}

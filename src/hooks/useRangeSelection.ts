import { useState } from "react";
import { ordinal, type CalendarDate } from "../core";
import type { CalendarProps, DateRange } from "../types/calendar";
export type RangePickerProps = Omit<
  CalendarProps,
  "value" | "onDateSelect" | "range"
> & {
  value?: DateRange | null;
  onChange?: (range: DateRange) => void;
};
export function useRangeSelection({ value, onChange }: RangePickerProps) {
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
  return { range, select };
}

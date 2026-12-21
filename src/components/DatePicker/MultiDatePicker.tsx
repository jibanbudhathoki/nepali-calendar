import { useState } from "react";
import { NepaliCalendar, type SingleDateProps } from "../Calendar";
import { ordinal, type CivilDate } from "../../core";
export type MultiProps = Omit<SingleDateProps, "value" | "onDateSelect"> & {
  value?: readonly CivilDate[];
  onChange?: (dates: CivilDate[]) => void;
};
export function NepaliMultiDatePicker({
  value,
  onChange,
  ...props
}: MultiProps) {
  const [local, setLocal] = useState<CivilDate[]>([]);
  const dates = value ?? local;
  return (
    <NepaliCalendar
      {...props}
      selectedDates={dates}
      onDateSelect={({ bs }) => {
        const others = dates.filter((d) => ordinal(d) !== ordinal(bs));
        const next =
          others.length === dates.length
            ? [...others, bs].sort((a, b) => ordinal(a) - ordinal(b))
            : others;
        setLocal(next);
        onChange?.(next);
      }}
    />
  );
}

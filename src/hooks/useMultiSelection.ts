import { useState } from "react";
import { ordinal, type CalendarDate, type CivilDate } from "../core";
import type { SingleDateProps } from "../types/calendar";
export type MultiProps = Omit<SingleDateProps, "value" | "onDateSelect"> & {
  value?: readonly CivilDate[];
  onChange?: (dates: CivilDate[]) => void;
};
export function useMultiSelection({ value, onChange }: MultiProps) {
  const [local, setLocal] = useState<CivilDate[]>([]);
  const dates = value ?? local;
  function toggle({ bs }: CalendarDate) {
    const others = dates.filter((d) => ordinal(d) !== ordinal(bs));
    const next =
      others.length === dates.length
        ? [...others, bs].sort((a, b) => ordinal(a) - ordinal(b))
        : others;
    setLocal(next);
    onChange?.(next);
  }
  return { dates, toggle };
}

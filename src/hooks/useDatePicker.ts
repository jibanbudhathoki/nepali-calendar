import { useState } from "react";
import {
  adToBs,
  describeDate,
  formatBS,
  iso,
  ordinal,
  digits,
  type CalendarDate,
  type CivilDate,
} from "../core";
import type { SingleDateProps } from "../types/calendar";
export type CalendarType = "ad" | "bs" | "both";
export type PickerOptions = Omit<
  SingleDateProps,
  "displayCalendar" | "onDateSelect" | "value"
> & {
  defaultCalendar?: "ad" | "bs";
  presentation?: "inline" | "modal" | "sheet";
  placeholder?: string;
} & (
    | {
        mode?: "single";
        value?: CivilDate | null;
        onChange?: (date: CalendarDate) => void;
      }
    | {
        mode: "range" | "multiple";
        value?: readonly CivilDate[];
        onChange?: (dates: CalendarDate[]) => void;
      }
  );
export type UniversalDatePickerProps = PickerOptions & {
  calendarType?: CalendarType;
};
export function useDatePicker(p: UniversalDatePickerProps) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState(p.defaultCalendar ?? "bs");
  const [local, setLocal] = useState<CivilDate[]>([]);
  const { calendarType = "both", language = "en", mode = "single" } = p;
  // The input convention stays fixed while the user switches views.
  const convert = calendarType === "ad" ? adToBs : (d: CivilDate) => d;
  const convertOptional = (d?: CivilDate) => d && convert(d);
  const view = calendarType === "both" ? tab : calendarType;
  const compare = (a: CivilDate, b: CivilDate) => ordinal(a) - ordinal(b);
  const values =
    p.value === undefined
      ? local
      : p.value === null
        ? []
        : Array.isArray(p.value)
          ? p.value.map(convert).sort(compare)
          : [convert(p.value as CivilDate)];
  const ne = language === "ne";
  const label =
    values
      .map((d) =>
        view === "ad"
          ? digits(iso(describeDate(d).ad), language)
          : formatBS(d, language),
      )
      .join(mode === "range" ? " – " : ", ") ||
    p.placeholder ||
    (ne ? "मिति छान्नुहोस्" : "Select date");
  function select(d: CalendarDate) {
    let next = [d.bs];
    if (p.mode === "multiple") {
      const others = values.filter((v) => compare(v, d.bs) !== 0);
      next =
        others.length === values.length
          ? [...values, d.bs].sort(compare)
          : others;
      p.onChange?.(next.map(describeDate));
    } else if (p.mode === "range") {
      if (values.length === 1) next = [values[0], d.bs].sort(compare);
      p.onChange?.(next.map(describeDate));
      if (next.length === 2) setOpen(false);
    } else {
      if (p.mode === "single" || p.mode === undefined) p.onChange?.(d);
      setOpen(false);
    }
    setLocal(next);
  }
  const calendar: SingleDateProps & {
    selectedDates?: CivilDate[];
    range?: { start: CivilDate; end?: CivilDate } | null;
  } = {
    ...p,
    displayCalendar: view,
    initialMonth: values[0] ?? convertOptional(p.initialMonth),
    minDate: convertOptional(p.minDate),
    maxDate: convertOptional(p.maxDate),
    disabledDates: p.disabledDates?.map(convert),
    events: p.events?.map((e) => ({ ...e, date: convert(e.date) })),
    value: mode === "single" ? (values[0] ?? null) : null,
    selectedDates: mode === "multiple" ? values : undefined,
    range:
      mode === "range"
        ? values.length
          ? { start: values[0], end: values[1] }
          : null
        : undefined,
    onDateSelect: select,
  };
  return {
    open,
    setOpen,
    view,
    setTab,
    calendar,
    label,
    canSwitch: calendarType === "both",
    done: ne ? "ठीक छ" : "Done",
  };
}

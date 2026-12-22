import { useEffect, useRef, useState } from "react";
import { formatBS, type CalendarDate } from "../../../core";
import type { CalendarProps } from "../../../types/calendar";
import { NepaliCalendar } from "../Calendar";
import { themeProps } from "../../themes";

export type DatePickerProps = Omit<CalendarProps, "onDateSelect" | "range"> & {
  placeholder?: string;
  onChange?: (date: CalendarDate) => void;
};
export function NepaliDatePicker({
  placeholder,
  onChange,
  value,
  ...props
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [local, setLocal] = useState<CalendarDate>();
  const current = value === undefined ? local?.bs : value;
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  return (
    <div
      ref={root}
      className="nc nc-picker"
      {...themeProps(props)}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          e.stopPropagation();
          close();
        }
      }}
    >
      <button
        type="button"
        className="nc-trigger"
        aria-expanded={open}
        ref={trigger}
        onClick={() => setOpen(!open)}
      >
        {current
          ? formatBS(current, props.language)
          : (placeholder ??
            (props.language === "ne" ? "मिति छान्नुहोस्" : "Select date"))}
        <span aria-hidden>⌄</span>
      </button>
      {open && (
        <NepaliCalendar
          {...props}
          value={current}
          onDateSelect={(d) => {
            setLocal(d);
            close();
            onChange?.(d);
          }}
        />
      )}
    </div>
  );
}

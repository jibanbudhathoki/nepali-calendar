import { useRef, useEffect } from "react";
import {
  useDatePicker,
  type PickerOptions,
  type UniversalDatePickerProps,
} from "../../../hooks/useDatePicker";
import { themeProps } from "../../themes";
import { NepaliCalendar } from "../Calendar";
export function EnglishDatePicker(p: PickerOptions) {
  return <DatePicker {...p} calendarType="ad" />;
}
export function NeplaiDatePicker(p: PickerOptions) {
  return <DatePicker {...p} calendarType="bs" />;
}
export function DatePicker(p: UniversalDatePickerProps) {
  const { open, setOpen, view, setTab, calendar, label, canSwitch, done } =
    useDatePicker(p);
  const presentation = p.presentation ?? "inline";
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (!open) return;
    el?.showModal();
    const button = trigger.current;
    return () => {
      el?.close();
      button?.focus();
    };
  }, [open, presentation]);
  const close = () => setOpen(false);
  const panel = (
    <div>
      <div className="nc-head">
        {canSwitch &&
          (["bs", "ad"] as const).map((tab) => (
            <button
              type="button"
              key={tab}
              aria-pressed={view === tab}
              style={{
                color: view === tab ? "var(--nc-accent)" : "inherit",
                fontWeight: view === tab ? 800 : 400,
              }}
              onClick={() => setTab(tab)}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        <button
          type="button"
          style={{ gridColumn: 3, width: "max-content", justifySelf: "end" }}
          onClick={close}
        >
          {done}
        </button>
      </div>
      <NepaliCalendar {...calendar} />
    </div>
  );
  return (
    <div
      className="nc nc-picker"
      {...themeProps(p)}
      onKeyDown={(e) => {
        if (e.key === "Escape" && !e.defaultPrevented) close();
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="nc-trigger"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {label}
      </button>
      {open &&
        (presentation === "inline" ? (
          panel
        ) : (
          <dialog
            ref={dialog}
            className="nc nc-sheet"
            {...themeProps(p)}
            style={{
              ...themeProps(p).style,
              ...(presentation === "modal"
                ? { inset: 0, margin: "auto", borderRadius: 20 }
                : {}),
            }}
            aria-label={label}
            onCancel={close}
          >
            {panel}
          </dialog>
        ))}
    </div>
  );
}

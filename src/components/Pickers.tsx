import { useState } from "react";
import { Pressable, Text, View, useColorScheme } from "react-native";
import { formatBS, ordinal, type CalendarDate } from "../core";
import {
  NepaliCalendar,
  palettes,
  type CalendarProps,
  type DateRange,
} from "./Calendar";
type Base = Omit<CalendarProps, "onDateSelect" | "range">;
export type DatePickerProps = Base & {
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
  const scheme = useColorScheme();
  const c = {
    ...palettes[
      props.theme && props.theme !== "system"
        ? props.theme
        : scheme === "dark"
          ? "dark"
          : "light"
    ],
    ...props.colors,
  };
  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(!open)}
        style={{
          padding: 14,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: c.soft,
          backgroundColor: c.surface,
        }}
      >
        <Text style={{ color: c.ink }}>
          {current
            ? formatBS(current, props.language)
            : (placeholder ??
              (props.language === "ne" ? "मिति छान्नुहोस्" : "Select date"))}
        </Text>
      </Pressable>
      {open && (
        <NepaliCalendar
          {...props}
          value={current}
          onDateSelect={(date) => {
            setLocal(date);
            setOpen(false);
            onChange?.(date);
          }}
        />
      )}
    </View>
  );
}
export type RangePickerProps = Omit<Base, "value"> & {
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

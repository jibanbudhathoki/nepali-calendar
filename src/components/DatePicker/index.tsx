import { useColors } from "../../hooks/useColors";
import { useState } from "react";
import { NepaliCalendar, type CalendarProps } from "../Calendar";
import { Pressable, Text, View } from "react-native";
import { formatBS, type CalendarDate } from "../../core";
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
  const c = useColors(props);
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

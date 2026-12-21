import {
  Modal,
  Pressable,
  Text,
  TextInput,
  View,
  ScrollView,
  useColorScheme,
} from "react-native";
import { useEffect, useState } from "react";
import {
  digits,
  iso,
  ordinal,
  parseBS,
  describeDate,
  type CivilDate,
  type CalendarDate,
} from "../core";
import { NepaliCalendar, palettes, type CalendarProps } from "./Calendar";
type Single = Omit<CalendarProps, "selectedDates" | "weekly" | "range">;
export function NepaliWeekCalendar(props: Single) {
  return <NepaliCalendar {...props} weekly />;
}
export type MultiProps = Omit<Single, "value" | "onDateSelect"> & {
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
function useColors(props: Single) {
  const system = useColorScheme();
  return {
    ...palettes[
      props.theme && props.theme !== "system"
        ? props.theme
        : system === "dark"
          ? "dark"
          : "light"
    ],
    ...props.colors,
  };
}
export type InputProps = Pick<
  Single,
  | "language"
  | "theme"
  | "colors"
  | "value"
  | "minDate"
  | "maxDate"
  | "disabledDates"
  | "isDateDisabled"
> & { onChange?: (d: CalendarDate) => void; onClear?: () => void };
export function NepaliDateInput(props: InputProps) {
  const { value, language = "en" } = props;
  const [local, setLocal] = useState<CivilDate>();
  const current = value === undefined ? local : value;
  const initial = current ? digits(iso(current), language) : "";
  const [text, setText] = useState(initial);
  const [error, setError] = useState(false);
  const c = useColors(props);
  const ne = language === "ne";
  useEffect(() => {
    setText(initial);
    setError(false);
  }, [initial]);
  function submit() {
    if (!text.trim()) {
      setLocal(undefined);
      props.onClear?.();
      setError(false);
      return;
    }
    const bs = parseBS(text);
    if (
      !bs ||
      (props.minDate && ordinal(bs) < ordinal(props.minDate)) ||
      (props.maxDate && ordinal(bs) > ordinal(props.maxDate)) ||
      props.disabledDates?.some((d) => ordinal(d) === ordinal(bs)) ||
      props.isDateDisabled?.(describeDate(bs))
    ) {
      setError(true);
      return;
    }
    setError(false);
    setText(digits(iso(bs), language));
    setLocal(bs);
    props.onChange?.(describeDate(bs));
  }
  return (
    <View>
      <TextInput
        accessibilityLabel={ne ? "नेपाली मिति" : "BS date"}
        placeholder={ne ? "२०८३-०१-०१" : "YYYY-MM-DD"}
        placeholderTextColor={c.soft}
        style={{
          borderWidth: 1,
          borderRadius: 12,
          borderColor: error ? c.weekend : c.soft,
          color: c.ink,
          backgroundColor: c.surface,
          padding: 14,
        }}
        value={text}
        onChangeText={(v) => {
          setText(v);
          setError(false);
        }}
        onEndEditing={submit}
        returnKeyType="done"
      />
      {error && (
        <Text accessibilityRole="alert" style={{ color: c.weekend }}>
          {ne ? "मिति अमान्य वा उपलब्ध छैन" : "Invalid or unavailable BS date"}
        </Text>
      )}
    </View>
  );
}
export function NepaliCalendarSheet({
  visible,
  onClose,
  onDateSelect,
  ...props
}: Single & { visible: boolean; onClose: () => void }) {
  const c = useColors(props);
  const label = props.language === "ne" ? "बन्द गर्नुहोस्" : "Close";
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "flex-end",
          backgroundColor: "#061D2B77",
        }}
      >
        <Pressable accessible={false} style={{ flex: 1 }} onPress={onClose} />
        <View
          accessibilityViewIsModal
          style={{
            maxHeight: "90%",
            backgroundColor: c.surface,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            paddingBottom: 32,
          }}
        >
          <Pressable
            accessibilityRole="button"
            onPress={onClose}
            style={{ alignSelf: "flex-end", padding: 16 }}
          >
            <Text style={{ color: c.accent, fontWeight: "700" }}>{label}</Text>
          </Pressable>
          <ScrollView>
            <NepaliCalendar
              {...props}
              onDateSelect={(date) => {
                onDateSelect?.(date);
                onClose();
              }}
            />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

import { Modal, Pressable, View, Text, ScrollView } from "react-native";
import {
  useDatePicker,
  type PickerOptions,
  type UniversalDatePickerProps,
} from "../../hooks/useDatePicker";
import { useColors } from "../../hooks/useColors";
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
  const c = useColors(p);
  const presentation = p.presentation ?? "inline";
  const close = () => setOpen(false);
  const panel = (
    <View style={{ backgroundColor: c.surface, padding: 8, borderRadius: 16 }}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        {canSwitch &&
          (["bs", "ad"] as const).map((tab) => (
            <Pressable
              key={tab}
              accessibilityRole="button"
              accessibilityState={{ selected: view === tab }}
              onPress={() => setTab(tab)}
              style={{
                padding: 14,
                borderRadius: 12,
                backgroundColor: view === tab ? c.accent : c.surface,
              }}
            >
              <Text style={{ color: view === tab ? c.onAccent : c.ink }}>
                {tab.toUpperCase()}
              </Text>
            </Pressable>
          ))}
        <Pressable
          accessibilityRole="button"
          style={{ marginLeft: "auto", padding: 14 }}
          onPress={close}
        >
          <Text style={{ color: c.accent }}>{done}</Text>
        </Pressable>
      </View>
      <NepaliCalendar {...calendar} />
    </View>
  );
  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(!open)}
        style={{
          padding: 14,
          backgroundColor: c.surface,
          borderWidth: 1,
          borderColor: c.soft,
          borderRadius: 12,
        }}
      >
        <Text style={{ color: c.ink }}>{label}</Text>
      </Pressable>
      {open &&
        (presentation === "inline" ? (
          panel
        ) : (
          <Modal
            transparent
            animationType={presentation === "sheet" ? "slide" : "fade"}
            onRequestClose={close}
          >
            <View
              style={{
                flex: 1,
                backgroundColor: "#0007",
                justifyContent:
                  presentation === "sheet" ? "flex-end" : "center",
                padding: presentation === "sheet" ? 0 : 16,
              }}
            >
              <ScrollView style={{ flexGrow: 0, maxHeight: "90%" }}>
                {panel}
              </ScrollView>
            </View>
          </Modal>
        ))}
    </View>
  );
}

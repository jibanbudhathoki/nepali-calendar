import { useColors } from "../../hooks/useColors";
import { Modal, Pressable, Text, View, ScrollView } from "react-native";
import { NepaliCalendar, type SingleDateProps } from "./index";
export function NepaliCalendarSheet({
  visible,
  onClose,
  onDateSelect,
  ...props
}: SingleDateProps & { visible: boolean; onClose: () => void }) {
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

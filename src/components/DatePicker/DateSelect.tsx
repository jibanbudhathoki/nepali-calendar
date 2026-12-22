import { ScrollView, View, Text, Pressable } from "react-native";
import { useColors } from "../../hooks/useColors";
import {
  useNepaliDatePicker,
  type DateSelectProps,
} from "../../hooks/useNepaliDatePicker";
export function NepaliDateSelect(props: DateSelectProps) {
  const { fields, labels, choose } = useNepaliDatePicker(props);
  const c = useColors(props);
  return (
    <View
      style={{
        flexDirection: "row",
        padding: 8,
        borderRadius: 14,
        backgroundColor: c.surface,
        gap: 6,
      }}
    >
      {fields.map(({ options, value, part }) => (
        <View key={part} style={{ flex: part === "month" ? 1.4 : 1 }}>
          <Text
            style={{
              textAlign: "center",
              fontWeight: "700",
              paddingBottom: 6,
              color: c.soft,
            }}
          >
            {labels[part]}
          </Text>
          <ScrollView
            key={part + String(value)}
            nestedScrollEnabled
            style={{ height: 220 }}
            contentOffset={{
              x: 0,
              y:
                44 *
                Math.max(0, options.findIndex((o) => o.value === value) - 2),
            }}
          >
            {options.map((o) => (
              <Pressable
                key={o.value}
                accessibilityRole="button"
                accessibilityLabel={labels[part] + " " + o.label}
                disabled={o.disabled}
                accessibilityState={{
                  disabled: o.disabled,
                  selected: value === o.value,
                }}
                onPress={() => choose(part, o.value)}
                style={{
                  height: 44,
                  justifyContent: "center",
                  borderRadius: 10,
                  backgroundColor: value === o.value ? c.accent : "transparent",
                  opacity: o.disabled ? 0.35 : 1,
                }}
              >
                <Text
                  style={{
                    color: value === o.value ? c.onAccent : c.ink,
                    textAlign: "center",
                  }}
                >
                  {o.label}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      ))}
    </View>
  );
}

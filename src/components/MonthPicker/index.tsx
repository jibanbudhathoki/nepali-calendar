import { Pressable, Text, View } from "react-native";
import { monthNames } from "../../core";
import type { JumpProps } from "../../types/pickers";
export function MonthPicker({
  names,
  year,
  month,
  min,
  max,
  lang,
  c,
  onSelect,
}: JumpProps) {
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
      {(names ?? monthNames[lang]).map((label, i) => {
        const disabled =
          (year === min.year && i + 1 < min.month) ||
          (year === max.year && i + 1 > max.month);
        return (
          <Pressable
            key={label}
            accessibilityRole="button"
            disabled={disabled}
            accessibilityState={{ selected: i + 1 === month, disabled }}
            onPress={() => onSelect({ year, month: i + 1, day: 1 })}
            style={{
              width: "33.333%",
              minHeight: 52,
              justifyContent: "center",
              opacity: disabled ? 0.35 : 1,
            }}
          >
            <Text
              style={{
                textAlign: "center",
                color: i + 1 === month ? c.accent : c.ink,
                fontWeight: i + 1 === month ? "800" : "400",
              }}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

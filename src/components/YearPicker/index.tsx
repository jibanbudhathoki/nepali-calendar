import { Pressable, Text, ScrollView } from "react-native";
import { digits } from "../../core";
import type { JumpProps } from "../../types/pickers";
export function YearPicker({
  year,
  month,
  min,
  max,
  lang,
  c,
  onSelect,
}: JumpProps) {
  return (
    <ScrollView
      horizontal
      contentOffset={{ x: Math.max(0, year - min.year - 1) * 72, y: 0 }}
    >
      {Array.from(
        { length: max.year - min.year + 1 },
        (_, i) => min.year + i,
      ).map((y) => (
        <Pressable
          key={y}
          accessibilityRole="button"
          accessibilityState={{ selected: y === year }}
          onPress={() => onSelect({ year: y, month, day: 1 })}
          style={{ width: 72, minHeight: 48, justifyContent: "center" }}
        >
          <Text
            style={{
              textAlign: "center",
              fontWeight: y === year ? "800" : "400",
              color: y === year ? c.accent : c.ink,
            }}
          >
            {digits(y, lang)}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

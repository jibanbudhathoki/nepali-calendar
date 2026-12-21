import { Pressable, ScrollView, Text, View } from "react-native";
import { digits, monthNames, type Language, type CivilDate } from "../core";
import type { palettes } from "./Calendar";
type Props = {
  year: number;
  month: number;
  min: CivilDate;
  max: CivilDate;
  lang: Language;
  c: typeof palettes.light;
  onSelect: (date: CivilDate) => void;
};
export function MonthJump({ year, month, min, max, lang, c, onSelect }: Props) {
  return (
    <View>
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
      <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
        {monthNames[lang].map((label, i) => {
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
    </View>
  );
}

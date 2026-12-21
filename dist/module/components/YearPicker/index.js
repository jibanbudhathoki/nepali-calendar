"use strict";

import { Pressable, Text, ScrollView } from "react-native";
import { digits } from "../../core/index.js";
import { jsx as _jsx } from "react/jsx-runtime";
export function YearPicker({
  year,
  month,
  min,
  max,
  lang,
  c,
  onSelect
}) {
  return /*#__PURE__*/_jsx(ScrollView, {
    horizontal: true,
    contentOffset: {
      x: Math.max(0, year - min.year - 1) * 72,
      y: 0
    },
    children: Array.from({
      length: max.year - min.year + 1
    }, (_, i) => min.year + i).map(y => /*#__PURE__*/_jsx(Pressable, {
      accessibilityRole: "button",
      accessibilityState: {
        selected: y === year
      },
      onPress: () => onSelect({
        year: y,
        month,
        day: 1
      }),
      style: {
        width: 72,
        minHeight: 48,
        justifyContent: "center"
      },
      children: /*#__PURE__*/_jsx(Text, {
        style: {
          textAlign: "center",
          fontWeight: y === year ? "800" : "400",
          color: y === year ? c.accent : c.ink
        },
        children: digits(y, lang)
      })
    }, y))
  });
}
//# sourceMappingURL=index.js.map
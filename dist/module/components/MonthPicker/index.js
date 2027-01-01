"use strict";

import { Pressable, Text, View } from "react-native";
import { monthNames } from "../../core/index.js";
import { jsx as _jsx } from "react/jsx-runtime";
export function MonthPicker({
  names,
  year,
  month,
  min,
  max,
  lang,
  c,
  onSelect
}) {
  return /*#__PURE__*/_jsx(View, {
    style: {
      flexDirection: "row",
      flexWrap: "wrap"
    },
    children: (names ?? monthNames[lang]).map((label, i) => {
      const disabled = year === min.year && i + 1 < min.month || year === max.year && i + 1 > max.month;
      return /*#__PURE__*/_jsx(Pressable, {
        accessibilityRole: "button",
        disabled: disabled,
        accessibilityState: {
          selected: i + 1 === month,
          disabled
        },
        onPress: () => onSelect({
          year,
          month: i + 1,
          day: 1
        }),
        style: {
          width: "33.333%",
          minHeight: 52,
          justifyContent: "center",
          opacity: disabled ? 0.35 : 1
        },
        children: /*#__PURE__*/_jsx(Text, {
          style: {
            textAlign: "center",
            color: i + 1 === month ? c.accent : c.ink,
            fontWeight: i + 1 === month ? "800" : "400"
          },
          children: label
        })
      }, label);
    })
  });
}
//# sourceMappingURL=index.js.map
"use strict";

import { Pressable, ScrollView, Text, View } from "react-native";
import { digits, monthNames } from "../core/index.js";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function MonthJump({
  year,
  month,
  min,
  max,
  lang,
  c,
  onSelect
}) {
  return /*#__PURE__*/_jsxs(View, {
    children: [/*#__PURE__*/_jsx(ScrollView, {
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
    }), /*#__PURE__*/_jsx(View, {
      style: {
        flexDirection: "row",
        flexWrap: "wrap"
      },
      children: monthNames[lang].map((label, i) => {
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
    })]
  });
}
//# sourceMappingURL=MonthJump.js.map
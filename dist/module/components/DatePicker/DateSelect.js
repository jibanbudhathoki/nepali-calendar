"use strict";

import { ScrollView, View, Text, Pressable } from "react-native";
import { useColors } from "../../hooks/useColors.js";
import { useNepaliDatePicker } from "../../hooks/useNepaliDatePicker.js";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function NepaliDateSelect(props) {
  const {
    fields,
    labels,
    choose
  } = useNepaliDatePicker(props);
  const c = useColors(props);
  return /*#__PURE__*/_jsx(View, {
    style: {
      flexDirection: "row",
      padding: 8,
      borderRadius: 14,
      backgroundColor: c.surface,
      gap: 6
    },
    children: fields.map(({
      options,
      value,
      part
    }) => /*#__PURE__*/_jsxs(View, {
      style: {
        flex: part === "month" ? 1.4 : 1
      },
      children: [/*#__PURE__*/_jsx(Text, {
        style: {
          textAlign: "center",
          fontWeight: "700",
          paddingBottom: 6,
          color: c.soft
        },
        children: labels[part]
      }), /*#__PURE__*/_jsx(ScrollView, {
        nestedScrollEnabled: true,
        style: {
          height: 220
        },
        contentOffset: {
          x: 0,
          y: 44 * Math.max(0, options.findIndex(o => o.value === value) - 2)
        },
        children: options.map(o => /*#__PURE__*/_jsx(Pressable, {
          accessibilityRole: "button",
          accessibilityLabel: labels[part] + " " + o.label,
          disabled: o.disabled,
          accessibilityState: {
            disabled: o.disabled,
            selected: value === o.value
          },
          onPress: () => choose(part, o.value),
          style: {
            height: 44,
            justifyContent: "center",
            borderRadius: 10,
            backgroundColor: value === o.value ? c.accent : "transparent",
            opacity: o.disabled ? 0.35 : 1
          },
          children: /*#__PURE__*/_jsx(Text, {
            style: {
              color: value === o.value ? c.onAccent : c.ink,
              textAlign: "center"
            },
            children: o.label
          })
        }, o.value))
      }, part + String(value))]
    }, part))
  });
}
//# sourceMappingURL=DateSelect.js.map
"use strict";

import { useColors } from "../../hooks/useColors.js";
import { TextInput, View, Text } from "react-native";
import { useDateInput } from "../../hooks/useDateInput.js";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function NepaliDateInput(props) {
  const {
    text,
    error,
    ne,
    submit,
    change
  } = useDateInput(props);
  const c = useColors(props);
  return /*#__PURE__*/_jsxs(View, {
    children: [/*#__PURE__*/_jsx(TextInput, {
      accessibilityLabel: ne ? "नेपाली मिति" : "BS date",
      placeholder: ne ? "२०८३-०१-०१" : "YYYY-MM-DD",
      placeholderTextColor: c.soft,
      style: {
        borderWidth: 1,
        borderRadius: 12,
        borderColor: error ? c.weekend : c.soft,
        color: c.ink,
        backgroundColor: c.surface,
        padding: 14
      },
      value: text,
      onChangeText: change,
      onEndEditing: submit,
      returnKeyType: "done"
    }), error && /*#__PURE__*/_jsx(Text, {
      accessibilityRole: "alert",
      style: {
        color: c.weekend
      },
      children: ne ? "मिति अमान्य वा उपलब्ध छैन" : "Invalid or unavailable BS date"
    })]
  });
}
//# sourceMappingURL=DateInput.js.map
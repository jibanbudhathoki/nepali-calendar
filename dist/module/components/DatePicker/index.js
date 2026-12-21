"use strict";

import { useColors } from "../../hooks/useColors.js";
import { useState } from "react";
import { NepaliCalendar } from "../Calendar/index.js";
import { Pressable, Text, View } from "react-native";
import { formatBS } from "../../core/index.js";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function NepaliDatePicker({
  placeholder,
  onChange,
  value,
  ...props
}) {
  const [open, setOpen] = useState(false);
  const [local, setLocal] = useState();
  const current = value === undefined ? local?.bs : value;
  const c = useColors(props);
  return /*#__PURE__*/_jsxs(View, {
    children: [/*#__PURE__*/_jsx(Pressable, {
      accessibilityRole: "button",
      accessibilityState: {
        expanded: open
      },
      onPress: () => setOpen(!open),
      style: {
        padding: 14,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: c.soft,
        backgroundColor: c.surface
      },
      children: /*#__PURE__*/_jsx(Text, {
        style: {
          color: c.ink
        },
        children: current ? formatBS(current, props.language) : placeholder ?? (props.language === "ne" ? "मिति छान्नुहोस्" : "Select date")
      })
    }), open && /*#__PURE__*/_jsx(NepaliCalendar, {
      ...props,
      value: current,
      onDateSelect: date => {
        setLocal(date);
        setOpen(false);
        onChange?.(date);
      }
    })]
  });
}
//# sourceMappingURL=index.js.map
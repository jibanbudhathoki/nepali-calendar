"use strict";

import { useState } from "react";
import { Pressable, Text, View, useColorScheme } from "react-native";
import { formatBS, ordinal } from "../core/index.js";
import { NepaliCalendar, palettes } from "./Calendar.js";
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
  const scheme = useColorScheme();
  const c = {
    ...palettes[props.theme && props.theme !== "system" ? props.theme : scheme === "dark" ? "dark" : "light"],
    ...props.colors
  };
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
export function NepaliDateRangePicker({
  value,
  onChange,
  ...props
}) {
  const [local, setLocal] = useState(null);
  const range = value === undefined ? local : value;
  function select({
    bs
  }) {
    const next = !range || range.end ? {
      start: bs
    } : ordinal(bs) < ordinal(range.start) ? {
      start: bs,
      end: range.start
    } : {
      start: range.start,
      end: bs
    };
    setLocal(next);
    onChange?.(next);
  }
  return /*#__PURE__*/_jsx(NepaliCalendar, {
    ...props,
    range: range,
    onDateSelect: select
  });
}
//# sourceMappingURL=Pickers.js.map